import React, { useState, useEffect } from 'react';
import { medicamentService } from '../services';

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStatistics();
    }, []);

    const fetchStatistics = async () => {
        try {
            const response = await medicamentService.getStatistics();
            if (response.data.success) {
                setStats(response.data.data);
            } else {
                setError('Impossible de récupérer les statistiques.');
            }
        } catch (err) {
            setError('Erreur lors du chargement des statistiques.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    const formatCurrency = (value) =>
        Number(value || 0).toLocaleString('fr-FR', {
            style: 'currency',
            currency: 'EUR',
            minimumFractionDigits: 2,
        });

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
                <p className="text-gray-600 mt-2">Bienvenue dans le tableau de bord de gestion pharmaceutique.</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-700">{error}</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow p-6">
                    <p className="text-sm text-gray-500">Total médicaments</p>
                    <p className="mt-3 text-3xl font-semibold text-gray-900">{stats?.total || 0}</p>
                </div>
                <div className="bg-white rounded-xl shadow p-6">
                    <p className="text-sm text-gray-500">Médicaments actifs</p>
                    <p className="mt-3 text-3xl font-semibold text-green-600">{stats?.active || 0}</p>
                </div>
                <div className="bg-white rounded-xl shadow p-6">
                    <p className="text-sm text-gray-500">Produits expirés</p>
                    <p className="mt-3 text-3xl font-semibold text-red-600">{stats?.expired || 0}</p>
                </div>
                <div className="bg-white rounded-xl shadow p-6">
                    <p className="text-sm text-gray-500">Stock faible</p>
                    <p className="mt-3 text-3xl font-semibold text-yellow-600">{stats?.low_stock || 0}</p>
                </div>
                <div className="bg-white rounded-xl shadow p-6">
                    <p className="text-sm text-gray-500">Valeur du stock</p>
                    <p className="mt-3 text-3xl font-semibold text-purple-600">{formatCurrency(stats?.total_value)}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-3">Alertes importantes</h2>
                    <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-yellow-50 border border-yellow-200">
                            <p className="text-sm text-yellow-700">{stats?.low_stock || 0} médicament(s) en stock critique</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-red-50 border border-red-200">
                            <p className="text-sm text-red-700">{stats?.expired || 0} produit(s) expirés</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-600 to-sky-700 rounded-xl shadow-lg text-white p-6">
                    <h2 className="text-lg font-semibold mb-3">RxPharm</h2>
                    <p className="text-sm leading-6">
                        Interface professionnelle pour gérer les stocks, suivre les expirations et maintenir une pharmacie productive.
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-blue-100">
                        <li>• Suivi des stocks en temps réel</li>
                        <li>• Gestion centralisée des médicaments</li>
                        <li>• Rapports de performance et alertes</li>
                    </ul>
                </div>

                <div className="bg-white rounded-xl shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-3">Recommandations</h2>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li>• Réapprovisionner les produits en stock faible</li>
                        <li>• Vérifier les lots proches de l’expiration</li>
                        <li>• Ajuster les prix et les marges régulièrement</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
