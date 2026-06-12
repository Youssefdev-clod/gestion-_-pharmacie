<?php

namespace App\Services;

use App\Models\Medicament;
use App\Models\MouvementStock;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class MedicamentService
{
    public function index(array $filters = []): LengthAwarePaginator
    {
        $perPage = $filters['per_page'] ?? 15;
        $sortBy = $filters['sort_by'] ?? 'id';
        $sortOrder = $filters['sort_order'] ?? 'asc';
        $search = $filters['search'] ?? null;
        $categoryId = $filters['category_id'] ?? null;
        $lowStock = filter_var($filters['low_stock'] ?? false, FILTER_VALIDATE_BOOLEAN);
        $expired = filter_var($filters['expired'] ?? false, FILTER_VALIDATE_BOOLEAN);

        $query = Medicament::query();

        if ($categoryId) {
            $query->where('category_id', $categoryId);
        }

        if ($search) {
            $query->search($search);
        }

        if ($lowStock) {
            $query->lowStock();
        }

        if ($expired) {
            $query->expired();
        }

        if (in_array($sortBy, ['id', 'name', 'code', 'purchase_price', 'sale_price', 'stock_actuel', 'stock_minimum', 'created_at'], true)) {
            $query->orderBy($sortBy, $sortOrder);
        }

        return $query->with(['category', 'fournisseur'])->paginate($perPage);
    }

    public function create(array $data, ?UploadedFile $image = null, ?int $userId = null): Medicament
    {
        if ($image) {
            $data['image'] = $image->store('medicaments', 'public');
        }

        $medicament = Medicament::create($data);

        if ($data['stock_actuel'] > 0) {
            MouvementStock::create([
                'medicament_id' => $medicament->id,
                'user_id' => $userId,
                'type' => 'initial',
                'quantity' => $data['stock_actuel'],
                'stock_before' => 0,
                'stock_after' => $data['stock_actuel'],
                'reference' => 'Création du médicament',
            ]);
        }

        return $medicament->load(['category', 'fournisseur']);
    }

    public function update(Medicament $medicament, array $data, ?UploadedFile $image = null): Medicament
    {
        if ($image) {
            if ($medicament->image) {
                Storage::disk('public')->delete($medicament->image);
            }

            $data['image'] = $image->store('medicaments', 'public');
        }

        $medicament->update($data);

        return $medicament->load(['category', 'fournisseur']);
    }

    public function delete(Medicament $medicament): void
    {
        if ($medicament->image) {
            Storage::disk('public')->delete($medicament->image);
        }

        $medicament->delete();
    }

    public function show(Medicament $medicament): Medicament
    {
        return $medicament->load(['category', 'fournisseur', 'mouvementStocks']);
    }

    public function search(string $term, int $limit = 10): Collection
    {
        return Medicament::search($term)
            ->active()
            ->select('id', 'code', 'name', 'generic_name', 'stock_actuel', 'sale_price', 'image')
            ->limit($limit)
            ->get();
    }

    public function updateStock(Medicament $medicament, array $data, ?int $userId = null): Medicament
    {
        $quantity = $data['quantity'];
        $type = $data['type'];
        $reference = $data['reference'] ?? null;
        $notes = $data['notes'] ?? null;
        $stockBefore = $medicament->stock_actuel;

        if ($type === 'sale') {
            $medicament->decrement('stock_actuel', $quantity);
            $stockAfter = $stockBefore - $quantity;
        } else {
            $medicament->increment('stock_actuel', $quantity);
            $stockAfter = $stockBefore + $quantity;
        }

        MouvementStock::create([
            'medicament_id' => $medicament->id,
            'user_id' => $userId,
            'type' => $type,
            'quantity' => $quantity,
            'stock_before' => $stockBefore,
            'stock_after' => $stockAfter,
            'reference' => $reference,
            'notes' => $notes,
        ]);

        return $medicament->refresh();
    }

    public function lowStock(): Collection
    {
        return Medicament::lowStock()->active()->with(['category', 'fournisseur'])->orderBy('stock_actuel')->get();
    }

    public function expired(): Collection
    {
        return Medicament::expired()->with(['category', 'fournisseur'])->orderBy('expiry_date')->get();
    }

    public function statistics(): array
    {
        $stats = Medicament::query()
            ->selectRaw('COUNT(*) as total, SUM(stock_actuel <= stock_minimum) as low_stock, SUM(CASE WHEN expiry_date < CURRENT_DATE() THEN 1 ELSE 0 END) as expired, SUM(stock_actuel * sale_price) as total_value')
            ->first();

        return [
            'total' => $stats->total ?: 0,
            'low_stock' => $stats->low_stock ?: 0,
            'expired' => $stats->expired ?: 0,
            'total_value' => $stats->total_value ?: 0.00,
            'active' => Medicament::where('is_active', true)->count(),
        ];
    }
}
