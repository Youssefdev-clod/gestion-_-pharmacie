<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Medicament extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'fournisseur_id',
        'code',
        'barcode',
        'name',
        'generic_name',
        'dosage',
        'form',
        'unit',
        'batch_number',
        'expiry_date',
        'stock_actuel',
        'stock_minimum',
        'purchase_price',
        'sale_price',
        'is_active',
        'description',
        'image',
    ];

    protected $casts = [
        'expiry_date' => 'date',
        'purchase_price' => 'decimal:2',
        'sale_price' => 'decimal:2',
        'is_active' => 'boolean',
        'stock_actuel' => 'integer',
        'stock_minimum' => 'integer',
    ];

    /**
     * Relation avec la catégorie
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Categorie::class);
    }

    /**
     * Relation avec le fournisseur
     */
    public function fournisseur(): BelongsTo
    {
        return $this->belongsTo(Fournisseur::class);
    }

    /**
     * Relation avec les achats
     */
    public function achats(): HasMany
    {
        return $this->hasMany(Achat::class);
    }

    /**
     * Relation avec les ventes
     */
    public function ventes(): HasMany
    {
        return $this->hasMany(Vente::class);
    }

    /**
     * Relation avec les mouvements de stock
     */
    public function mouvementStocks(): HasMany
    {
        return $this->hasMany(MouvementStock::class);
    }

    /**
     * Vérifier si le médicament est expiré
     */
    public function isExpired(): bool
    {
        return $this->expiry_date && now()->startOfDay()->isAfter($this->expiry_date);
    }

    /**
     * Vérifier si le stock est insuffisant
     */
    public function isLowStock(): bool
    {
        return $this->stock_actuel <= $this->stock_minimum;
    }

    /**
     * Ajouter au stock
     */
    public function addStock(int $quantity, string $reference = null, int $userId = null): void
    {
        $stockBefore = $this->stock_actuel;
        $this->increment('stock_actuel', $quantity);

        MouvementStock::create([
            'medicament_id' => $this->id,
            'user_id' => $userId,
            'type' => 'purchase',
            'quantity' => $quantity,
            'stock_before' => $stockBefore,
            'stock_after' => $stockBefore + $quantity,
            'reference' => $reference,
        ]);
    }

    /**
     * Retirer du stock
     */
    public function removeStock(int $quantity, string $reference = null, int $userId = null): void
    {
        $stockBefore = $this->stock_actuel;
        $this->decrement('stock_actuel', $quantity);

        MouvementStock::create([
            'medicament_id' => $this->id,
            'user_id' => $userId,
            'type' => 'sale',
            'quantity' => $quantity,
            'stock_before' => $stockBefore,
            'stock_after' => $stockBefore - $quantity,
            'reference' => $reference,
        ]);
    }

    /**
     * Scope : Actif uniquement
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope : Expiré
     */
    public function scopeExpired($query)
    {
        return $query->where('expiry_date', '<', now());
    }

    /**
     * Scope : Stock faible
     */
    public function scopeLowStock($query)
    {
        return $query->whereRaw('stock_actuel <= stock_minimum');
    }

    /**
     * Scope : Recherche
     */
    public function scopeSearch($query, $term)
    {
        return $query->where('name', 'like', "%{$term}%")
            ->orWhere('code', 'like', "%{$term}%")
            ->orWhere('generic_name', 'like', "%{$term}%");
    }
}
