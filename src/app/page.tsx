import PortfolioWordmark from "@/components/PortfolioWordmark";
import AboutSection from "@/components/AboutSection";
import ScrollReveal from "@/components/ScrollReveal";
import ContactSection from "@/components/ContactSection";
import ProjectExhibition from "@/components/ProjectExhibition";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* COVER */}
      <section
        id="inicio"
        className="flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 md:px-12"
      >
        <PortfolioWordmark />

        <a
          href="#sobre-mi"
          aria-label="Continuar hacia la presentación"
          className="absolute bottom-8 text-sm text-muted transition-colors hover:text-burgundy"
        >
          ↓
        </a>
      </section>

      {/* INTRODUCTION */}
      <AboutSection />

      {/* PROJECTS */}
      <ProjectExhibition />

      {/* RENDERING GALLERY PREVIEW */}
      <section className="bg-[#211C1C] px-6 py-24 text-white md:px-12 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="mb-8 text-xs uppercase tracking-[0.3em] text-[#C7AC60]">
                  GALERÍA / 2026
                </p>

                <h2 className="text-5xl font-light uppercase leading-tight tracking-tight md:text-7xl">
                  RENDERIZAD
                  <span className="text-[#A45D70]">O</span>
                </h2>

                <p className="mt-5 text-xl font-light text-white/70 md:text-2xl">
                  de productos y espacios
                </p>
              </div>

              <div className="flex flex-col items-start gap-7">
                <p className="max-w-sm text-sm leading-relaxed text-white/60">
                  SolidWorks Visualize · KeyShot ·
                  Vray x Rhinoceros 3D
                </p>

                <Link
                  href="/renderizados"
                  className="border-b border-[#C7AC60] pb-3 text-sm uppercase tracking-[0.15em] transition-colors hover:text-[#C7AC60]"
                >
                  Explorar galería ↗
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CONTACT */}
      <ContactSection />

    </main>
  );
}
