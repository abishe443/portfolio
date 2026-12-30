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
    id: "cloud",
    label: "Cloud & Deployment",
    shortLabel: "Cloud",
    description: "Cloud computing fundamentals and web deployment.",
  },
  {
    id: "tools",
    label: "Development Tools",
    shortLabel: "Tools",
    description: "Tools for coding, collaboration, and version control.",
  },
  {
    id: "video",
    label: "Video Editing",
    shortLabel: "Video",
    description: "Editing, pacing and visual storytelling.",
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
 * Optional `projectSlug` and `proofUrl` fields are ready to connect real work later.
 */
export const skills: SkillItem[] = [
  // Frontend & Web
  { id: "html5", name: "HTML5", category: "frontend", level: "Familiar" },
  { id: "css3", name: "CSS3", category: "frontend", level: "Familiar" },
  { id: "javascript", name: "JavaScript", category: "frontend", level: "Familiar", featured: true },
  { id: "react", name: "React", category: "frontend", level: "Familiar", featured: true },

  // Backend & APIs
  { id: "nodejs", name: "Node.js", category: "backend", level: "Familiar", featured: true },

  // Databases
  { id: "mongodb", name: "MongoDB", category: "database", level: "Familiar", featured: true },
  { id: "sql", name: "SQL", category: "database", level: "Familiar" },

  // Programming Languages
  { id: "c", name: "C", category: "programming", level: "Familiar" },
  { id: "cpp", name: "C++", category: "programming", level: "Familiar" },
  { id: "java", name: "Java", category: "programming", level: "Familiar" },

  // Cloud & Deployment
  { id: "cloud-basics", name: "Cloud Fundamentals", category: "cloud", level: "Currently Learning" },
  { id: "vercel", name: "Vercel", category: "cloud", level: "Currently Learning" },
  { id: "deployment", name: "Web Deployment", category: "cloud", level: "Currently Learning" },

  // Development Tools
  { id: "antigravity", name: "Antigravity", category: "tools", level: "Familiar" },
  { id: "git", name: "Git", category: "tools", level: "Familiar" },
  { id: "github", name: "GitHub", category: "tools", level: "Familiar" },
  { id: "vscode", name: "VS Code", category: "tools", level: "Familiar" },
  { id: "figma", name: "Figma", category: "tools", level: "Familiar" },

  // Video Editing
  { id: "editing", name: "Video Editing", category: "video", level: "Familiar" },
  { id: "storytelling", name: "Visual Storytelling", category: "video", level: "Familiar" },
  { id: "pacing", name: "Cuts & Pacing", category: "video", level: "Familiar" },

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
