"use client";

import { useEffect, useState } from "react";
import { Container } from "./Layout";

export const Hero = ({ onCtaClick }: { onCtaClick?: () => void }) => {
    const [indexImages, setIndexImages] = useState(0);

    const images = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg"];

    useEffect(() => {
        const interval = setInterval(() => {
            setIndexImages((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative py-12 md:py-20">
            <Container>
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Image Section */}
                    <div className="relative order-2 md:order-1">
                        <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden bg-gradient-to-b from-[#F5C4B3] to-[#F5C4B3] shadow-lg hover:shadow-xl transition-all">
                            {images.map((img, inx) => (
                                <img
                                    key={inx}
                                    src={img}
                                    alt="Bebé explorando una actividad sensorial de Miss Karencita"
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-3000 ${indexImages === inx ? "opacity-100" : "opacity-0"}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="order-1 md:order-2 space-y-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-[#D85A30] font-semibold">
                                <i className="ti ti-photo"></i>
                                <span>Demostración de experiencia</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#8a3d5a] leading-tight">
                                Estimulación temprana hecha con amor
                            </h2>
                        </div>

                        <p className="text-lg md:text-xl text-[#7d6b6b] leading-relaxed">
                            Planes personalizados diseñados por una Licenciada
                            en Educación Infantil para potenciar el desarrollo
                            integral de tu bebé.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={onCtaClick}
                                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#EE8B8B] to-[#D4537E] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                                <i className="ti ti-heart"></i>
                                Quiero un plan
                            </button>
                            <a
                                href="https://wa.me/message/QORBR6VUOMP4H1"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 border-2 border-[#8a3d5a] text-[#8a3d5a] px-8 py-4 rounded-full font-semibold hover:bg-[#8a3d5a] hover:text-white transition-all duration-300"
                            >
                                <i className="ti ti-brand-whatsapp"></i>
                                Contactar
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};
