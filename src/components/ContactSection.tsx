
import ScrollReveal from "@/components/ScrollReveal";

const email = "sofiagutierrezbh18@gmail.com";

export default function ContactSection() {
    return (
        <section
            id="contacto"
            aria-labelledby="contact-title"
            className="relative overflow-hidden bg-[#EDEDED] px-6 py-28 text-[#171717] md:px-12 lg:py-40"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-28 top-16 h-72 w-72 rounded-full border border-burgundy/10 md:h-[500px] md:w-[500px]"
            />

            <div className="relative mx-auto max-w-7xl">
                <ScrollReveal>
                    <p className="mb-8 text-xs uppercase tracking-[0.3em] text-burgundy">
                        CONTACTO / 2026
                    </p>

                    <h2
                        id="contact-title"
                        className="max-w-5xl text-6xl font-light leading-[1.05] tracking-tight md:text-8xl lg:text-9xl"
                    >
                        Contact<span className="text-burgundy">o</span>.
                    </h2>

                    <div className="mt-16 border-t border-black/20 pt-8 md:mt-24">
                        <p className="mb-6 text-sm uppercase tracking-[0.15em] text-muted">
                            Correo electrónico
                        </p>

                        <a
                            href={`mailto:${email}`}
                            className="inline-block max-w-full break-all text-[clamp(1.25rem,4vw,3.7rem)] font-light leading-tight tracking-tight underline decoration-gold decoration-2 underline-offset-8 transition-colors duration-300 hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
                        >
                            {email}
                            <span className="ml-3 inline-block" aria-hidden="true">
                                ↗
                            </span>
                        </a>
                    </div>
                </ScrollReveal>

                <div className="mt-32 flex flex-wrap items-end justify-between gap-8 border-t border-black/15 pt-8">
                    <div>
                        <p className="text-xl font-medium">
                            Sofía Gutiérrez Bohórquez
                        </p>
                        <p className="mt-2 text-sm text-muted">
                            Diseñadora industrial y diseñadora de productos.
                        </p>
                    </div>

                    <a
                        href="#inicio"
                        className="border-b border-burgundy pb-2 text-xs uppercase tracking-[0.2em] transition-colors hover:text-burgundy"
                    >
                        Volver al inicio ↑
                    </a>
                </div>
            </div>
        </section>
    );
}
