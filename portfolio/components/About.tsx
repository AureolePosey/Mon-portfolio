import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/ui/FadeIn";
import { Icon } from "@/components/ui/Icon";
import { TechBadge } from "@/components/ui/TechBadge";
import { journeySteps } from "@/data/journey";

export function About() {
  return (
    <Section id="a-propos">
      <FadeIn>
        <SectionTitle
          index="01"
          eyebrow="À propos"
          title="Du développement web au Data Engineering"
          subtitle="Quatre ans de développement full stack, deux ans d'enseignement du SQL, puis des pipelines de données."
        />
      </FadeIn>

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <FadeIn className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
            <p>
              Je suis Data Engineer. Je construis des pipelines ETL/ELT en
              Python, SQL et PySpark : ingestion, contrôles qualité,
              modélisation en étoile, orchestration avec Airflow. Chaque
              pipeline est versionné et testé.
            </p>
            <p>
              J&apos;ai d&apos;abord passé quatre ans en développement full
              stack chez ROST Digital Services, jusqu&apos;à la mise en
              production. Mes compétences en SQL m&apos;y ont valu mes
              premières missions data. En parallèle, j&apos;ai enseigné les
              bases de données et le SQL pendant deux ans.
            </p>
            <p>
              Je suis aujourd&apos;hui en Bac+5 à l&apos;EPSI Lille, parcours
              Data, IA &amp; DevOps. Je cherche un stage en alternance en Data
              Engineering : 26 semaines en entreprise sur deux ans, au rythme
              du calendrier de l&apos;école.
            </p>
            <p className="border-l-2 border-signal pl-5 text-foreground">
              Basé à Lille, mobile dans le Nord, en Île-de-France et à Caen.
              Disponible dès maintenant.
            </p>
          </div>
        </FadeIn>

        <ol className="relative flex flex-col">
          {journeySteps.map((step, index) => {
            const isLast = index === journeySteps.length - 1;

            return (
              <li key={step.id} className="relative pl-14 sm:pl-16">
                {isLast ? null : (
                  <span
                    aria-hidden
                    className="absolute left-[19px] top-12 h-[calc(100%-2rem)] w-px bg-border sm:left-[23px]"
                  />
                )}

                <span
                  aria-hidden
                  className="absolute left-0 top-1 inline-flex size-10 items-center justify-center rounded-[3px] border border-border bg-surface text-accent sm:size-12"
                >
                  <Icon name={step.icon} className="size-5" />
                </span>

                <FadeIn delay={index * 0.05} className={isLast ? "" : "pb-10"}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")} / {step.label}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {step.skills.map((skill) => (
                      <li key={skill}>
                        <TechBadge label={skill} size="sm" />
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
