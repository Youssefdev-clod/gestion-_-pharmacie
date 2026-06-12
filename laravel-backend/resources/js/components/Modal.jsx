import React from 'react';

export default function Modal({ open, title, onClose, children }) {
    if (!open) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 pt-24 shadow-lg">
            <div className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl outline-none">
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                    <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                    <button
                        onClick={onClose}
                        className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                    >
                        Fermer
                    </button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}
