"use client";

import { useState } from "react";

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition">
                        <img
                            src="/miss_karencita.svg"
                            className="w-10 h-10 rounded-full bg-gradient-to-br from-[#EE8B8B] to-[#D4537E] flex items-center justify-center text-white font-bold text-sm"
                        />
                        <h1 className="text-lg font-serif font-bold text-[#8a3d5a]">
                            Miss Karencita
                        </h1>
                    </div>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-2xl text-gray-600 hover:text-gray-800 transition p-2"
                        aria-label="Toggle menu"
                    >
                        <i className="ti ti-menu-2"></i>
                    </button>

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex items-center gap-8">
                        <a
                            href="#como-funciona"
                            className="text-[#7d6b6b] hover:text-[#8a3d5a] transition font-medium"
                        >
                            Cómo funciona
                        </a>
                        <a
                            href="#testimonio"
                            className="text-[#7d6b6b] hover:text-[#8a3d5a] transition font-medium"
                        >
                            Sobre Karen
                        </a>
                        <a
                            href="#contacto"
                            className="bg-gradient-to-r from-[#EE8B8B] to-[#D4537E] text-white px-6 py-2 rounded-full font-semibold hover:shadow-md transition"
                        >
                            Contactar
                        </a>
                    </nav>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <nav className="md:hidden pb-4 space-y-3 border-t border-gray-200 pt-4">
                        <a
                            href="#como-funciona"
                            className="block text-[#7d6b6b] hover:text-[#8a3d5a] transition font-medium py-2"
                        >
                            Cómo funciona
                        </a>
                        <a
                            href="#testimonio"
                            className="block text-[#7d6b6b] hover:text-[#8a3d5a] transition font-medium py-2"
                        >
                            Sobre Karen
                        </a>
                        <a
                            href="#contacto"
                            className="block w-full text-center bg-gradient-to-r from-[#EE8B8B] to-[#D4537E] text-white px-6 py-2 rounded-full font-semibold hover:shadow-md transition"
                        >
                            Contactar
                        </a>
                    </nav>
                )}
            </div>
        </header>
    );
};
