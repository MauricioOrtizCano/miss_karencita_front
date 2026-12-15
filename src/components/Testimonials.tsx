import { Container, SectionTitle } from "./Layout";

const testimonials = [
    {
        quote: "El vínculo que Karen construyó con nuestra hija fue siempre muy cálido y respetuoso. Se sintió acogida, respetada y estimulada, y eso fortaleció su confianza y su manera de relacionarse con los demás.",
        author: "Familia de Macarena",
    },
    {
        quote: "Su forma de relacionarse con Mati fue siempre muy profesional y cariñosa; fue lo que nos hizo elegir ese lugar. Vimos grandes avances en él a nivel social, motriz, cognitivo y de lenguaje.",
        author: "Familia de Mati",
    },
    {
        quote: "Su acompañamiento fue cercano, tranquilo y seguro. Con las actividades sensoriales, nuestros hijos se levantaban con muchas ganas de ir; sentíamos que estaban con una integrante más de la familia.",
        author: "Familia de Liam y Noah",
    },
];

export const Testimonials = () => {
    return (
        <section className="py-12 md:py-20">
            <Container>
                <SectionTitle>Familias que confían</SectionTitle>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((testimony, i) => (
                        <div
                            key={i}
                            className="bg-white border border-dashed border-[#e3c4d0] rounded-2xl p-6 hover:shadow-md transition-all"
                        >
                            <i className="ti ti-quote text-2xl text-[#C9A24B] block mb-3"></i>
                            <p className="text-sm md:text-base text-[#5f5e5a] italic leading-relaxed">
                                {testimony.quote}
                            </p>
                            <p className="text-[#993556] text-sm font-medium mt-4 text-right">
                                — {testimony.author}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};
