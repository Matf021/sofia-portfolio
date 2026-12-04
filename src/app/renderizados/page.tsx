
import Link from "next/link";
import type { Metadata } from "next";
import RenderingGallery from "@/components/RenderingGallery";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
    title: "Renderizado de productos y espacios",
    description:
        "Galería de renderizado de productos y espacios de Sofía Gutiérrez Bohórquez.",
};

export default function RenderizadosPage() {
    return (
        <main className="min-h-screen bg-[#171515] text-white">

            {/* NAVIGATION */}
            <header className="px-6 py-8 md:px-12">
                <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6">
                    <Link
                        href="/"
                        className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                        ← Volver al portafolio
                    </Link>

                    <span className="text-xs uppercase tracking-[0.2em] text-[#C7AC60]">
                        Sofía Gutiérrez Bohórquez / 2026
                    </span>
                </nav>
            </header>

            {/* EDITORIAL HERO */}
            <section className="px-6 pb-20 pt-20 md:px-12 md:pb-32 md:pt-32">
                <div className="mx-auto max-w-7xl">
                    <ScrollReveal>
                        <p className="mb-8 text-xs uppercase tracking-[0.3em] text-[#C7AC60]">
                            PORTAFOLIO / GALERÍA
                        </p>

                        <h1 className="max-w-6xl text-[clamp(3.2rem,9vw,9rem)] font-light uppercase leading-[0.95] tracking-[-0.05em]">
                            RENDERIZAD<span className="text-[#A45D70]">O</span>
                        </h1>

                        <p className="mt-7 text-xl font-light tracking-[0.12em] text-white/75 md:text-3xl">
                            de productos y espacios
                        </p>
                    </ScrollReveal>

                    <div className="mt-24 flex items-end justify-between border-t border-white/20 pt-6">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                            Exploración visual
                        </p>

                        <p className="text-xs tabular-nums text-[#C7AC60]">
                            01 — 06
                        </p>
                    </div>
                </div>
            </section>

            {/* RENDERING EXHIBITION */}
            <section className="px-6 pb-32 md:px-12">
                <div className="mx-auto max-w-7xl">
                    <RenderingGallery />
                </div>
            </section>

            {/* END OF EXHIBITION */}
            <footer className="border-t border-white/15 px-6 py-16 md:px-12">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
                    <p className="text-sm text-white/50">
                        Sofía Gutiérrez Bohórquez / 2026
                    </p>

                    <Link
                        href="/#proyectos"
                        className="border-b border-[#C7AC60] pb-2 text-sm transition-colors hover:text-[#C7AC60]"
                    >
                        Explorar proyectos ↗
                    </Link>
                </div>
            </footer>
        </main>
    );
}

