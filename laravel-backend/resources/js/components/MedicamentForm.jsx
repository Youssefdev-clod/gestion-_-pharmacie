import React, { useEffect, useState } from 'react';

const initialState = {
    code: '',
    barcode: '',
    category_id: '',
    fournisseur_id: '',
    name: '',
    generic_name: '',
    dosage: '',
    form: '',
    unit: '',
    batch_number: '',
    expiry_date: '',
    stock_actuel: 0,
    stock_minimum: 0,
    purchase_price: 0.0,
    sale_price: 0.0,
    description: '',
    image: null,
};

export default function MedicamentForm({ medicament, categories, fournisseurs, onSubmit, onCancel, loading }) {
    const [form, setForm] = useState(initialState);
    const [preview, setPreview] = useState('');

    useEffect(() => {
        if (medicament) {
            setForm({
                code: medicament.code || '',
                barcode: medicament.barcode || '',
                category_id: medicament.category_id || '',
                fournisseur_id: medicament.fournisseur_id || '',
                name: medicament.name || '',
                generic_name: medicament.generic_name || '',
                dosage: medicament.dosage || '',
                form: medicament.form || '',
                unit: medicament.unit || '',
                batch_number: medicament.batch_number || '',
                expiry_date: medicament.expiry_date || '',
                stock_actuel: medicament.stock_actuel || 0,
                stock_minimum: medicament.stock_minimum || 0,
                purchase_price: medicament.purchase_price || 0.0,
                sale_price: medicament.sale_price || 0.0,
                description: medicament.description || '',
                image: null,
            });

            if (medicament.image) {
                setPreview(`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/storage/${medicament.image}`);
            }
        } else {
            setForm(initialState);
            setPreview('');
        }
    }, [medicament]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleNumberChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value === '' ? '' : Number(value) }));
    };

    const handleFileChange = (event) => {
        const file = event.target.files?.[0] || null;
        setForm((prev) => ({ ...prev, image: file }));

        if (file) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview('');
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const payload = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                if (key === 'image') {
                    if (value instanceof File) {
                        payload.append('image', value);
                    }
                } else {
                    payload.append(key, value);
                }
            }
        });

        onSubmit(payload, medicament?.id);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-gray-700">
                    Code produit
                    <input
                        name="code"
                        value={form.code}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Code barre
                    <input
                        name="barcode"
                        value={form.barcode}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-gray-700">
                    Médicament
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Dénomination générique
                    <input
                        name="generic_name"
                        value={form.generic_name}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <label className="space-y-2 text-sm text-gray-700">
                    Catégorie
                    <select
                        name="category_id"
                        value={form.category_id}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="">Sélectionnez une catégorie</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Fournisseur
                    <select
                        name="fournisseur_id"
                        value={form.fournisseur_id}
                        onChange={handleChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="">Sélectionnez un fournisseur</option>
                        {fournisseurs.map((fournisseur) => (
                            <option key={fournisseur.id} value={fournisseur.id}>{fournisseur.name}</option>
                        ))}
                    </select>
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Forme
                    <input
                        name="form"
                        value={form.form}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <label className="space-y-2 text-sm text-gray-700">
                    Dosage
                    <input
                        name="dosage"
                        value={form.dosage}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Unité
                    <input
                        name="unit"
                        value={form.unit}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    N° de lot
                    <input
                        name="batch_number"
                        value={form.batch_number}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <label className="space-y-2 text-sm text-gray-700">
                    Date d'expiration
                    <input
                        name="expiry_date"
                        type="date"
                        value={form.expiry_date}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Stock actuel
                    <input
                        name="stock_actuel"
                        type="number"
                        min="0"
                        value={form.stock_actuel}
                        onChange={handleNumberChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Seuil minimum
                    <input
                        name="stock_minimum"
                        type="number"
                        min="0"
                        value={form.stock_minimum}
                        onChange={handleNumberChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-gray-700">
                    Prix d'achat
                    <input
                        name="purchase_price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.purchase_price}
                        onChange={handleNumberChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
                <label className="space-y-2 text-sm text-gray-700">
                    Prix de vente
                    <input
                        name="sale_price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.sale_price}
                        onChange={handleNumberChange}
                        required
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                </label>
            </div>

            <label className="space-y-2 text-sm text-gray-700">
                Description
                <textarea
                    name="description"
                    rows="4"
                    value={form.description}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
            </label>

            <div className="grid gap-4 md:grid-cols-2 items-end">
                <label className="space-y-2 text-sm text-gray-700">
                    Image du produit
                    <input
                        name="image"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full text-sm text-gray-600"
                    />
                </label>
                {preview && (
                    <div className="rounded-3xl border border-gray-200 p-3 bg-gray-50">
                        <p className="text-sm font-medium text-gray-700 mb-2">Aperçu image</p>
                        <img src={preview} alt="Aperçu" className="h-32 w-full rounded-2xl object-cover" />
                    </div>
                )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                    Annuler
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                    {medicament ? 'Enregistrer les modifications' : 'Créer le médicament'}
                </button>
            </div>
        </form>
    );
}
