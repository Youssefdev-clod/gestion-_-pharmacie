<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMedicamentRequest;
use App\Http\Requests\UpdateMedicamentRequest;
use App\Models\Medicament;
use App\Services\MedicamentService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MedicamentController extends Controller
{
    private MedicamentService $service;

    public function __construct(MedicamentService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request): JsonResponse
    {
        $medicaments = $this->service->index($request->only([
            'per_page',
            'sort_by',
            'sort_order',
            'search',
            'category_id',
            'low_stock',
            'expired',
        ]));

        return response()->json([
            'success' => true,
            'data' => $medicaments,
            'message' => 'Médicaments récupérés avec succès.',
        ]);
    }

    public function store(StoreMedicamentRequest $request): JsonResponse
    {
        $medicament = $this->service->create(
            $request->validated(),
            $request->file('image'),
            auth()->id()
        );

        return response()->json([
            'success' => true,
            'data' => $medicament,
            'message' => 'Médicament créé avec succès.',
        ], 201);
    }

    public function show(Medicament $medicament): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->service->show($medicament),
            'message' => 'Médicament récupéré avec succès.',
        ]);
    }

    public function update(UpdateMedicamentRequest $request, Medicament $medicament): JsonResponse
    {
        $medicament = $this->service->update(
            $medicament,
            $request->validated(),
            $request->file('image')
        );

        return response()->json([
            'success' => true,
            'data' => $medicament,
            'message' => 'Médicament modifié avec succès.',
        ]);
    }

    public function destroy(Medicament $medicament): JsonResponse
    {
        $this->service->delete($medicament);

        return response()->json([
            'success' => true,
            'message' => 'Médicament supprimé avec succès.',
        ]);
    }

    public function search(Request $request): JsonResponse
    {
        $term = $request->get('q', '');
        $limit = (int) $request->get('limit', 10);

        if (strlen($term) < 2) {
            return response()->json([
                'success' => false,
                'message' => 'Le terme de recherche doit avoir au moins 2 caractères.',
            ], 400);
        }

        return response()->json([
            'success' => true,
            'data' => $this->service->search($term, $limit),
            'message' => 'Recherche effectuée avec succès.',
        ]);
    }

    public function updateStock(Request $request, Medicament $medicament): JsonResponse
    {
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
            'type' => 'required|in:purchase,sale,adjustment,transfer',
            'reference' => 'nullable|string|max:255',
            'notes' => 'nullable|string|max:1000',
        ]);

        if ($validated['type'] === 'sale' && $validated['quantity'] > $medicament->stock_actuel) {
            return response()->json([
                'success' => false,
                'message' => 'Stock insuffisant. Quantité disponible : ' . $medicament->stock_actuel,
            ], 400);
        }

        $medicament = $this->service->updateStock($medicament, $validated, auth()->id());

        return response()->json([
            'success' => true,
            'data' => $medicament,
            'message' => 'Stock mis à jour avec succès.',
        ]);
    }

    public function lowStockMedicaments(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->service->lowStock(),
            'message' => 'Médicaments en stock faible récupérés avec succès.',
        ]);
    }

    public function expiredMedicaments(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->service->expired(),
            'message' => 'Médicaments expirés récupérés avec succès.',
        ]);
    }

    public function statistics(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->service->statistics(),
            'message' => 'Statistiques récupérées avec succès.',
        ]);
    }
}
