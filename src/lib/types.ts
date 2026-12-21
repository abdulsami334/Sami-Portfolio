import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

export type IconComponent = LucideIcon | IconType;

export type SkillGroup = {
  title: string;
  summary: string;
  icon: IconComponent;
  skills: string[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  logo: string;
  summary: string;
  achievements: string[];
  technologies: string[];
};

export type Project = {
  title: string;
  tier: "flagship" | "more";
  category: "Voice AI" | "Computer Vision" | "Backend Systems" | "Applied AI" | "Mobile";
  status: string;
  ownership?: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  challenges: string[];
  decisions: string[];
  stack: string[];
  metrics: string[];
  links: {
    live?: string;
    github?: string;
    githubBackend?: string;
  };
  note?: string;
};

export type ArchitectureItem = {
  title: string;
  description: string;
  nodes: string[];
};

export type Capability = {
  title: string;
  tagline: string;
  icon: IconComponent;
  items: string[];
  proofLabel: string;
  proof: string;
};
