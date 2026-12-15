import type { JourneyStep } from "@/types";

export const journeySteps: JourneyStep[] = [
  {
    id: "full-stack",
    label: "2022 - 2026",
    title: "Développement full stack",
    description:
      "Quatre ans chez ROST Digital Services sur des applications métier, de la modélisation des données à la mise en production. C'est là que j'ai eu mes premières missions data.",
    skills: ["PHP", "Symfony", "React.js", "MySQL", "UML"],
    icon: "code",
  },
  {
    id: "teaching",
    label: "2024 - 2026",
    title: "Formateur en bases de données",
    description:
      "En parallèle, j'ai enseigné la modélisation, le SQL et l'administration de SGBD à CSU Le Pharaon et chez Jesmar, à temps partiel.",
    skills: ["SQL", "Modélisation", "SGBD"],
    icon: "database",
  },
  {
    id: "data-projects",
    label: "2026",
    title: "Projets Data Engineering",
    description:
      "Cinq projets publiés sur GitHub : détection de fraude sur plus d'un million de transactions, data warehouses en schéma en étoile, pipeline orchestré par Airflow avec tests et contrôles qualité.",
    skills: ["Python", "PySpark", "Spark SQL", "Apache Airflow", "Parquet"],
    icon: "workflow",
  },
  {
    id: "epsi",
    label: "Aujourd'hui",
    title: "Bac+5 à l'EPSI Lille",
    description:
      "Mastère Expert en informatique et systèmes d'information, parcours Data, IA & DevOps. Je cherche un stage en alternance en Data Engineering pour les deux ans du cursus.",
    skills: ["Data Engineering", "Intelligence artificielle"],
    icon: "chart",
  },
];
