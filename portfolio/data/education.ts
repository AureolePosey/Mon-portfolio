import type { Education, Language } from "@/types";

export const educations: Education[] = [
  {
    id: "epsi-lille",
    degree: "Mastère Expert en informatique et systèmes d'information",
    option: "Data, Intelligence Artificielle & DevOps",
    detail:
      "4e année en cours. Stage au rythme de l'alternance : 26 semaines en entreprise sur deux ans.",
    school: "EPSI Lille",
    location: "Lille, France",
    period: "Septembre 2026 - juin 2028",
    level: "Bac+5",
    highlights: [],
  },
  {
    id: "licence-pro-esgis",
    degree: "Licence professionnelle en informatique",
    option: "Réseaux et Télécommunications, Architecture des logiciels",
    school: "ESGIS",
    location: "Cotonou, Bénin",
    period: "2019 - 2022",
    level: "Bac+3",
    highlights: [
      "Architecture logicielle",
      "Bases de données relationnelles et modélisation",
      "Algorithmique et programmation",
      "Réseaux et systèmes (CCNA)",
      "Gestion de projet",
    ],
  },
  {
    id: "dt-maintenance-informatique",
    degree: "Diplôme de technicien",
    option: "Installation et maintenance en informatique",
    school: "Lycée technique FM Coulibaly",
    location: "Bénin",
    period: "2016 - 2019",
    level: "Bac technique",
    highlights: [
      "Maintenance de systèmes informatiques",
      "Architecture matérielle et réseaux",
      "Diagnostic de pannes",
    ],
  },
];

export const languages: Language[] = [
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "B2 (professionnel)" },
];
