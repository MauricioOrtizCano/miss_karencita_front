import { Container, SectionTitle } from "./Layout";

export const HowItWorks = () => {
    const steps = [
        {
            number: 1,
            icon: "ti-clipboard-heart",
            title: "Tamizaje pedagógico",
            bgColor: "bg-[#FBEAF0]",
            borderColor: "border-[#f3d4e0]",
            textColor: "text-[#D4537E]",
            darkText: "text-[#72243E]",
        },
        {
            number: 2,
            icon: "ti-route",
            title: "Tu plan",
            bgColor: "bg-[#FAECE7]",
            borderColor: "border-[#f3d0c3]",
            textColor: "text-[#D85A30]",
            darkText: "text-[#712B13]",
        },
        {
            number: 3,
            icon: "ti-home-heart",
            title: "En casa",
            bgColor: "bg-[#FAEEDA]",
            borderColor: "border-[#f0dcb0]",
            textColor: "text-[#BA7517]",
            darkText: "text-[#633806]",
        },
        {
            number: 4,
            icon: "ti-chart-line",
            title: "Seguimiento",
            bgColor: "bg-[#F4E4EC]",
            borderColor: "border-[#e9c4d6]",
            textColor: "text-[#993556]",
            darkText: "text-[#72243E]",
        },
    ];

    return (
        <section
            id="como-funciona"
            className="bg-[#FBEAF0] py-12 md:py-20 scroll-mt-20"
        >
            <Container>
                <SectionTitle>¿Cómo funciona?</SectionTitle>

                <div className="grid md:grid-cols-4 gap-4">
                    {steps.map((step) => (
                        <div
                            key={step.number}
                            className={`${step.bgColor} border ${step.borderColor} rounded-2xl p-5 transition-all hover:shadow-md hover:-translate-y-1`}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <i
                                    className={`ti ${step.icon} text-2xl ${step.textColor}`}
                                ></i>
                                <span
                                    className={`font-serif text-3xl font-bold ${step.textColor}`}
                                >
                                    {step.number}
                                </span>
                            </div>
                            <p
                                className={`text-sm font-semibold ${step.darkText}`}
                            >
                                {step.title}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};
