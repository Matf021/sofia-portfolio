
import Image from "next/image";
import Link from "next/link";

import ScrollReveal from "@/components/ScrollReveal";
import type { projects } from "@/data/projects";

type Project = (typeof projects)[number];

type Props = {
    project: Project;
    index: number;
};

const layouts = [
    "md:col-span-12",
    "md:col-span-7",
    "md:col-span-5 md:pt-24",
    "md:col-span-12",
    "md:col-span-5",
    "md:col-span-7 md:pt-24",
];

const backgrounds = [
    "bg-[#E5DAC3]",
    "bg-[#E4D6DE]",
    "bg-[#DDD5C8]",
    "bg-[#D8E5E7]",
    "bg-[#EAD9D2]",
    "bg-[#DFD1C6]",
];

const accents = [
    "bg-[#BFAE72]",
    "bg-[#A45D70]",
    "bg-[#AA8560]",
    "bg-[#5B8F9D]",
    "bg-[#BB7880]",
    "bg-[#B4774E]",
];

export default function ProjectCard({
    project,
    index,
}: Props) {
    const isFeatured = index === 0 || index === 3;

    const layout = layouts[index % layouts.length];
    const background = backgrounds[index % backgrounds.length];
    const accent = accents[index % accents.length];

    return (
        <article className={`min-w-0 ${layout}`}>
            <ScrollReveal delay={(index % 2) * 90}>
                <Link
                    href={`/proyectos/${project.slug}`}
                    aria-label={`Explorar ${project.title}`}
                    className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
                >
                    {/* Image exhibition */}
                    <div
                        className={`relative isolate overflow-hidden ${background}`}
                    >
                        <div
                            className={`relative ${isFeatured
                                    ? "aspect-[4/3] sm:aspect-[16/9]"
                                    : "aspect-[4/3]"
                                }`}
                        >
                            <Image
                                src={project.image}
                                alt={`Presentación de ${project.title}`}
                                fill
                                sizes={
                                    isFeatured
                                        ? "(max-width: 1280px) 100vw, 1280px"
                                        : "(max-width: 767px) 100vw, 60vw"
                                }
                                className="object-contain transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.035]"
                            />
                        </div>

                        {/* Accent line */}
                        <div
                            aria-hidden="true"
                            className={`absolute bottom-0 left-0 h-1 w-0 ${accent} transition-[width] duration-700 ease-out group-hover:w-full group-focus-visible:w-full`}
                        />

                        {/* Project number */}
                        <span className="absolute left-4 top-4 bg-[#EDEDED]/90 px-3 py-2 text-xs tracking-[0.18em] text-[#171717] backdrop-blur-sm md:left-6 md:top-6">
                            {String(index + 1).padStart(2, "0")} / 06
                        </span>

                        {/* Discover icon */}
                        <span
                            aria-hidden="true"
                            className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#171717]/85 text-xl text-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:bottom-7 md:right-7"
                        >
                            ↗
                        </span>
                    </div>

                    {/* Editorial caption */}
                    <div className="mt-5 flex items-start justify-between gap-4 border-t border-black/15 pt-5">
                        <div>
                            <h3
                                className={`font-light leading-tight tracking-tight transition-colors duration-300 group-hover:text-burgundy ${isFeatured
                                        ? "text-4xl md:text-6xl"
                                        : "text-3xl md:text-4xl"
                                    }`}
                            >
                                {project.title}
                            </h3>

                            <p className="mt-3 text-sm text-muted">
                                {project.category}
                            </p>
                        </div>

                        <span className="shrink-0 text-xs tabular-nums text-muted">
                            {project.year}
                        </span>
                    </div>
                </Link>
            </ScrollReveal>
        </article>
    );
}
