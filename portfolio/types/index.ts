export type IconName = "database" | "workflow" | "cloud" | "code" | "chart";

export type ProjectCategory = "data-engineering" | "data-analytics";

export interface PipelineStage {
  label: string;
  detail?: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  period?: string;
  tagline: string;
  /** Key result shown on the project card. */
  keyResult: string;
  description: string;
  problem: string;
  solution?: string;
  pipeline: PipelineStage[];
  technologies: string[];
  challenges?: string[];
  results?: string[];
  limitations?: string[];
  improvements?: string[];
  screenshots: Screenshot[];
  github?: string;
  demo?: string;
}

/** Smaller projects listed without a detail page. */
export interface OtherProject {
  title: string;
  context?: string;
  description: string;
  technologies: string[];
  github: string;
}

export interface JourneyStep {
  id: string;
  label: string;
  title: string;
  description: string;
  skills: string[];
  icon: IconName;
}

export interface Repository {
  name: string;
  description: string;
  url: string;
  language: string;
  topics: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: IconName;
  primary: boolean;
  skills: string[];
}

export type ExperienceKind = "software" | "teaching";

export interface Experience {
  id: string;
  role: string;
  company: string;
  contract: string;
  location: string;
  period: string;
  kind: ExperienceKind;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  option?: string;
  detail?: string;
  school: string;
  location: string;
  period: string;
  level: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  url?: string;
  credentialId?: string;
  skills: string[];
}

export interface Language {
  name: string;
  level: string;
}

export interface SiteConfig {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  stackLine: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroStack: string[];
  heroDescription: string;
  location: string;
  mobility: string;
  addressLocality: string;
  addressCountry: string;
  availabilityBadge: string;
  availability: string;
  email: string;
  phone: string;
  phoneHref: string;
  github: string;
  linkedin: string;
  cvPath: string;
  photoPath: string | null;
  siteUrl: string;
}
