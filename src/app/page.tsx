"use client";

import { useRef } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonial } from "@/components/Testimonial";
import { Testimonials } from "@/components/Testimonials";
import { LeadForm } from "./LeadForm/LeadForm";
import { Footer } from "@/components/Footer";
import { ChatButton } from "@/components/ChatButton";

export default function Home() {
    const formRef = useRef<HTMLDivElement>(null);

    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <Hero onCtaClick={scrollToForm} />
            <HowItWorks />
            <Testimonial />
            <Testimonials />
            
            <section ref={formRef} className="py-12 md:py-20 scroll-mt-20">
                <LeadForm />
            </section>
            
            <Footer />
            <ChatButton />
        </div>
    );
}
