import type { Repository } from "@/types";

export const repositories: Repository[] = [
  {
    name: "mobile-money-transactions-fraud-detection-pyspark",
    description:
      "Détection de fraude sur plus d'un million de transactions Mobile Money, avec variables comportementales calculées en Window Functions.",
    url: "https://github.com/AureolePosey/mobile-money-transactions-fraud-detection-pyspark",
    language: "Python",
    topics: ["pyspark", "fraud-detection", "parquet"],
  },
  {
    name: "healthcare-data-platform",
    description:
      "Pipeline en architecture médaillon orchestré par Airflow : cinq sources hospitalières transformées en Data Warehouse en étoile.",
    url: "https://github.com/AureolePosey/healthcare-data-platform",
    language: "Python",
    topics: ["pyspark", "airflow", "data-warehouse"],
  },
  {
    name: "real-estate-data-warehouse",
    description:
      "Données immobilières brutes converties en Data Warehouse en schéma en étoile avec PySpark, dimensionné pour plus de 2 millions de lignes.",
    url: "https://github.com/AureolePosey/real-estate-data-warehouse",
    language: "Python",
    topics: ["pyspark", "star-schema", "spark-sql"],
  },
  {
    name: "benin-mobile-money-pipeline",
    description:
      "Pipeline PySpark avec une étape de validation bloquante et une intégration continue GitHub Actions.",
    url: "https://github.com/AureolePosey/benin-mobile-money-pipeline",
    language: "Python",
    topics: ["pyspark", "ci-cd", "data-quality"],
  },
  {
    name: "benin-macroeconomic-analysis",
    description:
      "PIB, inflation et dépenses publiques du Bénin entre 2016 et 2024, à partir des données de la Banque mondiale.",
    url: "https://github.com/AureolePosey/benin-macroeconomic-analysis",
    language: "Jupyter Notebook",
    topics: ["pandas", "matplotlib", "eda"],
  },
];
