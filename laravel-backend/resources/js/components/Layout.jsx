import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout({ user, onLogout }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar user={user} onLogout={onLogout} />
            <div className="flex pt-16">
                <Sidebar />
                <main className="flex-1 ml-20 md:ml-64 p-6">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
