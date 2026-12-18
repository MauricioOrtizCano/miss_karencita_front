import { Container } from "./Layout";

export const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200 pt-6 pb-22 md:py-8">
            <Container>
                <div className="text-center space-y-2">
                    <p className="text-xs md:text-sm text-[#b5a39b]">
                        Datos tratados con tu autorización ·
                        <a
                            href="/politica-datos"
                            className="hover:text-[#8a3d5a] transition font-semibold"
                        >
                            {" "}
                            Política de privacidad
                        </a>
                    </p>
                    <p className="text-xs text-gray-400">
                        © 2026 Miss Karencita. Todos los derechos reservados.
                    </p>
                </div>
            </Container>
        </footer>
    );
};
