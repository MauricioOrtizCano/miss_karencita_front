import { Container, SectionTitle } from "./Layout";

export const Testimonials = () => {
  return (
    <section className="py-12 md:py-20">
      <Container>
        <SectionTitle>Familias que confían</SectionTitle>

        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="bg-white border border-dashed border-[#e3c4d0] rounded-2xl p-6 hover:shadow-md transition-all"
            >
              <i className="ti ti-quote text-2xl text-[#C9A24B] block mb-3"></i>
              <p className="text-sm md:text-base text-[#b09aa4] italic leading-relaxed">
                Espacio para testimonio real de una familia que ha confiado en Miss Karencita y vio los cambios en el desarrollo de su bebé.
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
