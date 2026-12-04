
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import { projects } from "@/data/projects";

export default function ProjectExhibition() {
    return (
        <section
            id="proyectos"
            aria-labelledby="projects-title"
            className="overflow-hidden px-6 py-28 md:px-12 lg:py-40"
        >
            <div className="mx-auto max-w-7xl">
                <ScrollReveal>
                    <div className="mb-16 flex flex-wrap items-end justify-between gap-8 border-b border-black/15 pb-8 md:mb-24">
                        <div>
                            <p className="mb-5 text-xs tracking-[0.3em] text-burgundy">
                                01 — 06
                            </p>

                            <h2
                                id="projects-title"
                                className="text-5xl font-light uppercase tracking-[0.12em] md:text-8xl"
                            >
                                PROYECT<span className="text-burgundy">O</span>S
                            </h2>
                        </div>

                        <p className="max-w-xs text-right text-sm text-muted">
                            Sofía Gutiérrez Bohórquez / 2026
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 gap-x-8 gap-y-20 md:grid-cols-12 md:gap-y-28 lg:gap-x-12">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.slug}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
