"use client";

import { useState } from "react";

export const ChatButton = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-[#EE8B8B] to-[#D4537E] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center gap-2 font-semibold text-sm z-50 group"
                aria-label="Abrir chat de dudas"
            >
                <span className="sm:inline text-sm">¿Dudas?</span>
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-6 md:bottom-28 md:right-8 w-72 bg-white rounded-2xl shadow-2xl p-6 z-50 border border-[#f0dde4] animate-in fade-in slide-in-from-bottom-4">
                    <div className="space-y-4">
                        <div className="flex justify-between items-start">
                            <h4 className="font-serif font-bold text-lg text-[#8a3d5a]">
                                ¿Cómo te podemos ayudar?
                            </h4>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-gray-400 hover:text-gray-600 transition"
                            >
                                <i className="ti ti-x text-xl"></i>
                            </button>
                        </div>
                        <p className="text-sm text-[#7d6b6b]">
                            Estamos aquí para responder tus preguntas sobre
                            nuestros planes de estimulación temprana y el
                            desarrollo de tu bebé.
                        </p>
                        <a
                            href="https://wa.me/message/FLJ4S2VYS5ROJ1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-gradient-to-r from-[#EE8B8B] to-[#D4537E] text-white py-2 rounded-lg font-semibold hover:shadow-md transition-all block text-center"
                        >
                            <i className="ti ti-brand-whatsapp mr-2"></i>
                            Contactar por WhatsApp
                        </a>
                    </div>
                </div>
            )}
        </>
    );
};
