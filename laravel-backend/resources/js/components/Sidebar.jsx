import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
    {
        label: 'Tableau de bord',
        path: '/dashboard',
        icon: 'M3 10h18M3 6h18M3 14h18',
    },
    {
        label: 'Médicaments',
        path: '/medicaments',
        icon: 'M12 8c-1.657 0-3 1.343-3 3 0 1.658 1.343 3 3 3s3-1.342 3-3c0-1.657-1.343-3-3-3z M6 18v-3.5a2.5 2.5 0 012.5-2.5h7a2.5 2.5 0 012.5 2.5V18',
    },
];

export default function Sidebar() {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(true);

    const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

    return (
        <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 fixed h-screen left-0 top-0 pt-20 overflow-y-auto`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-800 rounded-lg"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            <nav className="p-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                            isActive(item.path)
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-400 hover:bg-gray-800'
                        }`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                        {isOpen && <span className="text-sm font-medium">{item.label}</span>}
                    </Link>
                ))}
            </nav>

            {isOpen && (
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-gray-800 rounded-lg text-xs text-gray-400">
                    <p className="font-semibold text-white mb-1">RxPharm v1.0</p>
                    <p>Gestion Pharmacie</p>
                </div>
            )}
        </aside>
    );
}
