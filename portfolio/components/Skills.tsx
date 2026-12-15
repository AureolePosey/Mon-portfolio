import { FadeIn } from "@/components/ui/FadeIn";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TechBadge } from "@/components/ui/TechBadge";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <Section id="competences" className="bg-band">
      <FadeIn>
        <SectionTitle
          index="02"
          eyebrow="Compétences"
          title="Compétences techniques"
          subtitle="Les outils que j'utilise dans mes projets et que j'ai utilisés en entreprise."
        />
      </FadeIn>

      <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {skillGroups.map((group, index) => (
          <FadeIn
            key={group.id}
            delay={index * 0.04}
            className={index === 0 ? "lg:col-span-2" : ""}
          >
            <div className="flex items-center gap-3 border-b border-border-strong pb-3">
              <Icon
                name={group.icon}
                className={cn(
                  "size-[18px]",
                  group.primary ? "text-accent" : "text-muted",
                )}
              />
              <h3 className="text-base font-semibold tracking-tight">
                {group.title}
              </h3>
            </div>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <TechBadge
                    label={skill}
                    variant={group.primary ? "accent" : "default"}
                  />
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
