
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/projects";
import { projectThemes } from "@/data/project-themes";

type NextProjectProps = {
  currentSlug: string;
};

export default function NextProject({
  currentSlug,
}: NextProjectProps) {
  const currentIndex = projects.findIndex(
    (project) => project.slug === currentSlug
  );

  if (currentIndex === -1) return null;

  const nextIndex = (currentIndex + 1) % projects.length;
  const nextProject = projects[nextIndex];

  const theme =
    projectThemes[nextProject.slug as keyof typeof projectThemes];

  return (
    <section
      aria-label="Siguiente proyecto"
      className="bg-[#171515] text-white"
    >
      <Link
        href={`/proyectos/${nextProject.slug}`}
        className="group relative isolate block min-h-[65vh] overflow-hidden focus-visible:outline-4 focus-visible:outline-[#C7AC60]"
      >
        {/* Background preview */}
        <Image
          src={nextProject.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30 grayscale-[35%] transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
        />

        {/* Dark gradient for readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171515] via-[#171515]/85 to-[#171515]/35"
        />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[65vh] max-w-7xl flex-col justify-center px-6 py-24 md:px-12">
          <p className="mb-10 text-xs uppercase tracking-[0.3em] text-white/60">
            SIGUIENTE PROYECTO /{" "}
            {String(nextIndex + 1).padStart(2, "0")} —{" "}
            {String(projects.length).padStart(2, "0")}
          </p>

          <div className="flex items-center justify-between gap-6">
            <div>
              <h2 className="max-w-4xl text-5xl font-light leading-tight tracking-tight md:text-8xl">
                {nextProject.title}
              </h2>

              <p className={`mt-6 text-lg ${theme.accentText}`}>
                {nextProject.category}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="shrink-0 text-4xl text-[#C7AC60] transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2 md:text-7xl"
            >
              ↗
            </span>
          </div>

          <p className="mt-12 text-xs uppercase tracking-[0.2em] text-white/60">
            EXPLORAR PROYECTO
          </p>
        </div>
      </Link>
    </section>
  );
}
