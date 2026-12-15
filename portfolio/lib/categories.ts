import type { ProjectCategory } from "@/types";

export const categoryLabels: Record<ProjectCategory, string> = {
  "data-engineering": "Data Engineering",
  "data-analytics": "Data Analytics",
};

export const categoryBadgeClasses: Record<ProjectCategory, string> = {
  "data-engineering": "border-accent/30 bg-accent-soft text-accent",
  "data-analytics": "border-border-strong bg-surface-hover text-muted",
};
