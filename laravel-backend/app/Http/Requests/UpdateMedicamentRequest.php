<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateMedicamentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array|string>
     */
    public function rules(): array
    {
        $medicamentId = $this->route('medicament');

        return [
            'category_id' => 'required|integer|exists:categories,id',
            'fournisseur_id' => 'nullable|integer|exists:fournisseurs,id',
            'code' => 'required|string|unique:medicaments,code,' . $medicamentId . '|max:50',
            'name' => 'required|string|max:255',
            'generic_name' => 'nullable|string|max:255',
            'dosage' => 'nullable|string|max:100',
            'form' => 'nullable|string|max:100',
            'unit' => 'nullable|string|max:50',
            'batch_number' => 'nullable|string|max:100',
            'expiry_date' => 'nullable|date|after:today',
            'stock_actuel' => 'required|integer|min:0',
            'stock_minimum' => 'required|integer|min:0',
            'purchase_price' => 'required|numeric|min:0',
            'sale_price' => 'required|numeric|min:0',
            'is_active' => 'boolean',
            'description' => 'nullable|string|max:1000',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'category_id.required' => 'La catégorie est obligatoire.',
            'category_id.exists' => 'La catégorie sélectionnée n\'existe pas.',
            'code.required' => 'Le code du médicament est obligatoire.',
            'code.unique' => 'Ce code existe déjà.',
            'name.required' => 'Le nom du médicament est obligatoire.',
            'purchase_price.required' => 'Le prix d\'achat est obligatoire.',
            'sale_price.required' => 'Le prix de vente est obligatoire.',
            'stock_actuel.required' => 'La quantité en stock est obligatoire.',
            'expiry_date.after' => 'La date d\'expiration doit être après aujourd\'hui.',
            'image.image' => 'Le fichier doit être une image.',
            'image.max' => 'L\'image ne doit pas dépasser 2MB.',
        ];
    }
}
