import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "rost-digital-services",
    role: "Développeur web full stack",
    company: "ROST Digital Services",
    contract: "CDD",
    location: "Bénin, à distance",
    period: "Août 2022 - juillet 2026",
    kind: "software",
    summary:
      "Quatre ans sur des applications web métier, du recueil des besoins à la mise en production. Mes compétences en SQL m'ont valu mes premières missions data.",
    highlights: [
      "Pilotage d'une application de gestion de stock : recueil des besoins, cahier des charges, modélisation UML et mise en production",
      "Premières missions data, confiées pour mes compétences en SQL et en traitement de données",
      "Rédaction de spécifications fonctionnelles et coordination client sur tout le cycle de vie du projet",
      "Amélioration continue des parcours clients et support fonctionnel CRM",
    ],
    technologies: ["Symfony", "React.js", "WordPress", "Tailwind CSS", "MySQL"],
  },
  {
    id: "formateur",
    role: "Formateur informatique",
    company: "CSU Le Pharaon et Jesmar",
    contract: "Temps partiel",
    location: "Abomey-Calavi et Cotonou, Bénin",
    period: "Septembre 2024 - juillet 2026",
    kind: "teaching",
    summary:
      "Cours et travaux pratiques en parallèle de mon poste de développeur. J'y ai surtout enseigné les bases de données et le SQL.",
    highlights: [
      "Bases de données : modélisation, SQL, administration de SGBD",
      "Algorithmique et programmation web",
      "Accompagnement individuel des étudiants sur leurs projets pratiques",
    ],
    technologies: ["SQL", "Modélisation", "SGBD", "Algorithmique", "PHP"],
  },
  {
    id: "drwintech",
    role: "Développeur web",
    company: "Drwintech",
    contract: "Stage",
    location: "Cotonou, Bénin",
    period: "Mai - juillet 2022",
    kind: "software",
    summary:
      "Premier stage, sur une passerelle de paiement mobile money et le site de l'entreprise.",
    highlights: [
      "Mise à niveau d'une passerelle de paiement mobile money, en lien avec les équipes techniques et métier",
      "Optimisation SEO du site WordPress de l'entreprise",
    ],
    technologies: ["Symfony", "WordPress", "Bootstrap", "MySQL"],
  },
];
