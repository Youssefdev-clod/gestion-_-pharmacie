import React, { useEffect, useState } from 'react';
import Modal from '../components/Modal';
import MedicamentForm from '../components/MedicamentForm';
import { medicamentService, categorieService, fournisseurService } from '../services';

const PAGE_SIZE = 15;

export default function Medicaments() {
    const [medicaments, setMedicaments] = useState([]);
    const [categories, setCategories] = useState([]);
    const [fournisseurs, setFournisseurs] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filter, setFilter] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMedicament, setSelectedMedicament] = useState(null);

    useEffect(() => {
        fetchMetadata();
        fetchStatistics();
    }, []);

    useEffect(() => {
        fetchMedicaments();
    }, [page, search, filter]);

    const fetchMetadata = async () => {
        try {
            const [categoriesResponse, fournisseursResponse] = await Promise.all([
                categorieService.getAll(),
                fournisseurService.getAll(),
            ]);

            if (categoriesResponse.data.success) {
                setCategories(categoriesResponse.data.data);
            }

            if (fournisseursResponse.data.success) {
                setFournisseurs(fournisseursResponse.data.data);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchStatistics = async () => {
        try {
            const response = await medicamentService.getStatistics();
            if (response.data.success) {
                setStats(response.data.data);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchMedicaments = async () => {
        try {
            setLoading(true);
            setError('');

            let response;

            if (filter === 'low_stock') {
                response = await medicamentService.getLowStock();
            } else if (filter === 'expired') {
                response = await medicamentService.getExpired();
            } else {
                response = await medicamentService.getAll({
                    page,
                    per_page: PAGE_SIZE,
                    search: search || undefined,
                });
            }

            if (response.data.success) {
                const payload = response.data.data;

                if (Array.isArray(payload)) {
                    setMedicaments(payload);
                    setTotalPages(1);
                } else {
                    setMedicaments(payload.data || []);
                    setTotalPages(payload.last_page || 1);
                }
            } else {
                setError('Impossible de charger les médicaments.');
            }
        } catch (err) {
            setError('Erreur lors du chargement des médicaments.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const openModal = (medicament = null) => {
        setSelectedMedicament(medicament);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedMedicament(null);
        setIsModalOpen(false);
    };

    const handleSave = async (formData, id = null) => {
        try {
            setSaving(true);
            setError('');

            if (id) {
                await medicamentService.update(id, formData);
            } else {
                await medicamentService.create(formData);
            }

            await fetchMedicaments();
            await fetchStatistics();
            closeModal();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la sauvegarde du médicament.');
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (medicament) => {
        if (!window.confirm(`Supprimer le médicament ${medicament.name} ?`)) {
            return;
        }

        try {
            await medicamentService.delete(medicament.id);
            await fetchMedicaments();
            await fetchStatistics();
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la suppression du médicament.');
            console.error(err);
        }
    };

    const renderStockBadge = (medicament) => {
        const isLowStock = medicament.stock_actuel <= medicament.stock_minimum;
        const isExpired = medicament.expiry_date && new Date(medicament.expiry_date) < new Date();

        if (isExpired) {
            return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">Expiré</span>;
        }

        if (isLowStock) {
            return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">Stock faible</span>;
        }

        return <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Sain</span>;
    };

    const formatAmount = (value) =>
        Number(value || 0).toLocaleString('fr-FR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

    return (
        <div>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Médicaments</h1>
                    <p className="text-gray-600 mt-2">Gérez vos produits, suivez les stocks et mettez à jour les informations.</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                    + Ajouter un médicament
                </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3 mb-6">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    placeholder="Rechercher par nom, code ou générique"
                    className="col-span-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
                <div className="space-x-2 overflow-x-auto">
                    <button
                        onClick={() => {
                            setFilter('all');
                            setPage(1);
                        }}
                        className={`rounded-full px-4 py-3 text-sm font-semibold ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-200'}`}
                    >
                        Tous
                    </button>
                    <button
                        onClick={() => {
                            setFilter('low_stock');
                            setPage(1);
                        }}
                        className={`rounded-full px-4 py-3 text-sm font-semibold ${filter === 'low_stock' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 border border-gray-200'}`}
                    >
                        Stock faible
                    </button>
                    <button
                        onClick={() => {
                            setFilter('expired');
                            setPage(1);
                        }}
                        className={`rounded-full px-4 py-3 text-sm font-semibold ${filter === 'expired' ? 'bg-red-500 text-white' : 'bg-white text-gray-700 border border-gray-200'}`}
                    >
                        Expirés
                    </button>
                </div>
            </div>

            {error && (
                <div className="mb-6 rounded-2xl bg-red-50 p-4 text-sm text-red-700 border border-red-200">
                    {error}
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-3 mb-6">
                <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                    <p className="text-sm text-gray-500">Total affichés</p>
                    <p className="mt-3 text-3xl font-semibold text-gray-900">{medicaments.length}</p>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                    <p className="text-sm text-gray-500">Stock critique</p>
                    <p className="mt-3 text-3xl font-semibold text-yellow-600">{stats?.low_stock || 0}</p>
                </div>
                <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                    <p className="text-sm text-gray-500">Expirés</p>
                    <p className="mt-3 text-3xl font-semibold text-red-600">{stats?.expired || 0}</p>
                </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Produit</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Catégorie</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Stock</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Prix vente</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Expiration</th>
                            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                        {loading ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-16 text-center text-gray-500">
                                    Chargement des médicaments...
                                </td>
                            </tr>
                        ) : medicaments.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-16 text-center text-gray-500">
                                    Aucun médicament trouvé.
                                </td>
                            </tr>
                        ) : (
                            medicaments.map((medicament) => (
                                <tr key={medicament.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {medicament.image ? (
                                                <img
                                                    src={`${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/storage/${medicament.image}`}
                                                    alt={medicament.name}
                                                    className="h-12 w-12 rounded-2xl object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                                    {medicament.name?.charAt(0)}
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-semibold text-gray-900">{medicament.name}</p>
                                                <p className="text-sm text-gray-500">{medicament.code}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{medicament.category?.name || '-'}</td>
                                    <td className="px-6 py-4">{renderStockBadge(medicament)}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{formatAmount(medicament.sale_price)} €</td>
                                    <td className="px-6 py-4 text-sm text-gray-700">
                                        {medicament.expiry_date ? new Date(medicament.expiry_date).toLocaleDateString('fr-FR') : 'N/A'}
                                    </td>
                                    <td className="px-6 py-4 text-right text-sm font-medium">
                                        <button
                                            onClick={() => openModal(medicament)}
                                            className="mr-3 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                                        >
                                            Éditer
                                        </button>
                                        <button
                                            onClick={() => handleDelete(medicament)}
                                            className="rounded-lg bg-red-50 px-4 py-2 text-red-700 transition hover:bg-red-100"
                                        >
                                            Supprimer
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {filter === 'all' && totalPages > 1 && (
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <button
                        onClick={() => setPage(Math.max(1, page - 1))}
                        disabled={page === 1}
                        className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                        Précédent
                    </button>
                    {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                        <button
                            key={pageNumber}
                            onClick={() => setPage(pageNumber)}
                            className={`rounded-full px-4 py-2 text-sm font-semibold ${page === pageNumber ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'}`}
                        >
                            {pageNumber}
                        </button>
                    ))}
                    <button
                        onClick={() => setPage(Math.min(totalPages, page + 1))}
                        disabled={page === totalPages}
                        className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                        Suivant
                    </button>
                </div>
            )}

            <Modal open={isModalOpen} onClose={closeModal} title={selectedMedicament ? 'Modifier le médicament' : 'Ajouter un médicament'}>
                <MedicamentForm
                    medicament={selectedMedicament}
                    categories={categories}
                    fournisseurs={fournisseurs}
                    onCancel={closeModal}
                    onSubmit={handleSave}
                    loading={saving}
                />
            </Modal>
        </div>
    );
}
