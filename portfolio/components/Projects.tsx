import { ArrowUpRight } from "lucide-react";

import { ProjectCard } from "@/components/ProjectCard";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { FadeIn } from "@/components/ui/FadeIn";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TechBadge } from "@/components/ui/TechBadge";
import { otherProjects } from "@/data/otherProjects";
import { projects } from "@/data/projects";

function position(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function Projects() {
  return (
    <Section id="projets">
      <FadeIn>
        <SectionTitle
          index="03"
          eyebrow="Projets"
          title="Projets Data Engineering"
          subtitle="Des pipelines construits de bout en bout, de l'ingestion à la couche analytique. Le code de chacun est sur GitHub."
        />
      </FadeIn>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <FadeIn
            key={project.slug}
            delay={Math.min(index, 3) * 0.05}
            className={project.featured ? "lg:col-span-2" : ""}
          >
            <ProjectCard project={project} index={position(index)} />
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-16">
        <h3 className="border-b border-border-strong pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Autres projets
        </h3>
        <ul className="flex flex-col">
          {otherProjects.map((project) => (
            <li
              key={project.title}
              className="grid gap-x-8 gap-y-3 border-b border-border py-5 sm:grid-cols-[1fr_auto]"
            >
              <div>
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-semibold tracking-tight">
                    {project.title}
                  </span>
                  {project.context ? (
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {project.context}
                    </span>
                  ) : null}
                </p>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <li key={technology}>
                      <TechBadge label={technology} size="sm" />
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Code source de ${project.title} sur GitHub`}
                className="inline-flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.1em] text-muted transition-colors duration-200 hover:text-foreground"
              >
                <GitHubIcon className="size-3.5" />
                Code
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  );
}
