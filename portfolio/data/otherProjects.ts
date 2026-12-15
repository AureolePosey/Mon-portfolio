import type { OtherProject } from "@/types";

export const otherProjects: OtherProject[] = [
  {
    title: "Linux Server Automation",
    description:
      "Automatisation de l'administration d'un serveur Linux : installation, utilisateurs, SSH, pare-feu, Nginx et tâches cron, avec une configuration par environnement. Projet versionné, releases publiées sur GitHub.",
    technologies: ["Bash", "Linux", "Git"],
    github: "https://github.com/AureolePosey/linux-server-automation",
  },
  {
    title: "Sentinel-X",
    context: "Workshop EPSI",
    description:
      "API de collecte de mesures IoT en temps réel, stockage PostgreSQL, alertes et flux chiffrés en TLS. Projet de groupe réalisé en 4 jours.",
    technologies: ["Node.js", "MQTT", "PostgreSQL"],
    github: "https://github.com/AureolePosey/sentinel-X-G2",
  },
];
