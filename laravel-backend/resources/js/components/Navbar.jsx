import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleLogout = async () => {
        onLogout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-lg border-b border-gray-200">
            <div className="px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/dashboard" className="flex items-center">
                    <div className="text-2xl font-bold text-blue-600">
                        RxPharm
                    </div>
                </Link>

                {/* Center - Navigation Links */}
                <div className="hidden md:flex space-x-8 flex-1 justify-center">
                    <Link 
                        to="/dashboard" 
                        className="text-gray-600 hover:text-blue-600 transition"
                    >
                        Tableau de bord
                    </Link>
                    <Link 
                        to="/medicaments" 
                        className="text-gray-600 hover:text-blue-600 transition"
                    >
                        Médicaments
                    </Link>
                </div>

                {/* Right - User Menu */}
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition"
                        >
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <span className="text-blue-600 font-semibold">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <span className="text-sm font-medium">{user?.name}</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                        </button>

                        {/* Dropdown */}
                        {isDropdownOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50">
                                <Link
                                    to="/profile"
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg"
                                >
                                    Mon profil
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 rounded-b-lg"
                                >
                                    Déconnexion
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
