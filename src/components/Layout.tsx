export const Container = ({
    children,
    className = "",
    as: Component = "div",
}: {
    children: React.ReactNode;
    className?: string;
    as?: React.ElementType;
}) => {
    const As = Component as any;
    return (
        <As className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
            {children}
        </As>
    );
};

export const Section = ({
    children,
    className = "",
    bgColor = "bg-white",
}: {
    children: React.ReactNode;
    className?: string;
    bgColor?: string;
}) => {
    return (
        <section className={`py-12 md:py-20 ${bgColor} ${className}`}>
            <Container>{children}</Container>
        </section>
    );
};

export const SectionTitle = ({
    children,
    subtitle,
    className = "",
}: {
    children: React.ReactNode;
    subtitle?: string;
    className?: string;
}) => {
    return (
        <div className={`text-center space-y-2 mb-12 ${className}`}>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#8a3d5a]">
                {children}
            </h2>
            {subtitle && (
                <p className="text-sm md:text-base text-[#b09aa4]">
                    {subtitle}
                </p>
            )}
        </div>
    );
};
