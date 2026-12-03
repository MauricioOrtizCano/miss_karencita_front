import { Container } from "./Layout";

export const Testimonial = () => {
  return (
    <section id="testimonio" className="py-12 md:py-20 scroll-mt-20">
      <Container>
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-[#f0dde4] flex gap-6 md:gap-8 items-start hover:shadow-lg transition-all">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-[#FBEAF0] to-[#FCF4F0] border-4 border-[#C9A24B] flex items-center justify-center text-gray-400 flex-shrink-0">
              <i className="ti ti-user text-3xl"></i>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-2">
            <p className="text-xs md:text-sm font-semibold text-[#993556] uppercase tracking-wide">
              Sobre mí
            </p>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#72243E]">
              Hola, soy Karen, Licenciada en Educación Infantil 💛
            </h3>
            <p className="text-sm md:text-base text-[#7d6b6b] leading-relaxed">
              Llevo más de 5 años acompañando a familias en los primeros años de sus bebés, esos en los que cada logro como un gateo, una palabra, un juego nuevo que construyen las bases de toda su vida. Mi forma de trabajar parte de observar y respetar el ritmo de cada niño, para estimularlo desde el juego y el cariño, nunca desde la presión. Aquí no vas a encontrar fórmulas mágicas, sino un plan pensado para tu bebé y alguien que camina el proceso a tu lado.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
