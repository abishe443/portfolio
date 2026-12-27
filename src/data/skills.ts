import type { SkillCategory, SkillItem } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend & Web",
    shortLabel: "Frontend",
    description: "Core web technologies for building responsive, structured user interfaces.",
  },
  {
    id: "backend",
    label: "Backend & APIs",
    shortLabel: "Backend",
    description: "Server-side JavaScript foundations within the MERN stack.",
  },
  {
    id: "database",
    label: "Databases",
    shortLabel: "Database",
    description: "Document and relational database fundamentals.",
  },
  {
    id: "programming",
    label: "Programming Languages",
    shortLabel: "Languages",
    description: "General-purpose languages supporting coursework and problem solving.",
  },
  {
    id: "tools",
    label: "Development Tools",
    shortLabel: "Tools",
    description: "Daily workflow tools for coding, version control, API checks, and UI design.",
  },
  {
    id: "design",
    label: "Design & Creative",
    shortLabel: "Design",
    description: "User-centered interface thinking and visual layout fundamentals.",
  },
  {
    id: "interpersonal",
    label: "Professional & Interpersonal",
    shortLabel: "Soft Skills",
    description: "Core strengths supporting study, collaboration, and problem solving.",
    isCoreStrength: true,
  },
];

/**
 * Only confirmed skills are listed here.
 * Every technical & design skill is classified honestly as "Familiar".
 * Optional `projectSlug` and `proofUrl` fields are ready to connect real work later.
 */
export const skills: SkillItem[] = [
  // Frontend & Web
  { id: "html5", name: "HTML5", category: "frontend", level: "Familiar" },
  { id: "css3", name: "CSS3", category: "frontend", level: "Familiar" },
  { id: "javascript", name: "JavaScript", category: "frontend", level: "Familiar", featured: true },
  { id: "typescript", name: "TypeScript", category: "frontend", level: "Familiar" },
  { id: "react", name: "React", category: "frontend", level: "Familiar", featured: true },
  { id: "tailwindcss", name: "Tailwind CSS", category: "frontend", level: "Familiar" },

  // Backend & APIs
  { id: "nodejs", name: "Node.js", category: "backend", level: "Familiar", featured: true },
  { id: "expressjs", name: "Express.js", category: "backend", level: "Familiar", featured: true },

  // Databases
  { id: "mongodb", name: "MongoDB", category: "database", level: "Familiar", featured: true },
  { id: "sql", name: "SQL", category: "database", level: "Familiar" },

  // Programming Languages
  { id: "python", name: "Python", category: "programming", level: "Familiar" },
  { id: "c", name: "C", category: "programming", level: "Familiar" },
  { id: "cpp", name: "C++", category: "programming", level: "Familiar" },
  { id: "java", name: "Java", category: "programming", level: "Familiar" },

  // Development Tools
  { id: "git", name: "Git", category: "tools", level: "Familiar" },
  { id: "github", name: "GitHub", category: "tools", level: "Familiar" },
  { id: "vscode", name: "VS Code", category: "tools", level: "Familiar" },
  { id: "postman", name: "Postman", category: "tools", level: "Familiar" },
  { id: "figma", name: "Figma", category: "tools", level: "Familiar" },

  // Design & Creative
  { id: "ui-ux", name: "UI/UX Design", category: "design", level: "Familiar", featured: true },

  // Professional & Interpersonal (Top 5 confirmed core strengths)
  { id: "problem-solving", name: "Problem Solving", category: "interpersonal" },
  { id: "communication", name: "Communication", category: "interpersonal" },
  { id: "teamwork", name: "Teamwork & Collaboration", category: "interpersonal" },
  { id: "critical-thinking", name: "Critical Thinking", category: "interpersonal" },
  { id: "adaptability", name: "Adaptability", category: "interpersonal" },
];

export const featuredSkillNames = skills
  .filter((skill) => skill.featured)
  .map((skill) => skill.name);
