import type { Project } from "@/types/portfolio";

/**
 * Add your real projects to this array when they are ready.
 * No sample or fictional projects are included to keep your portfolio 100% honest.
 *
 * Example structure (uncomment and replace with real information):
 *
 * {
 *   slug: "my-first-mern-app",
 *   title: "Project Title",
 *   category: "Full-Stack Web App",
 *   summary: "One-line summary of what the project solves.",
 *   description: "Longer explanation of context, goals, and audience.",
 *   image: "/images/projects/my-first-mern-app.png",
 *   imageAlt: "Screenshot of Project Title",
 *   year: "2026",
 *   role: "Solo Developer",
 *   technologies: ["MongoDB", "Express.js", "React", "Node.js"],
 *   skillsDemonstrated: ["UI/UX Design", "Problem Solving"],
 *   contribution: "What you personally designed and built.",
 *   challenges: "Key technical or design challenge encountered.",
 *   solutions: "How you approached and solved that challenge.",
 *   liveUrl: "https://example.com",
 *   sourceUrl: "https://github.com/your-username/repo",
 *   featured: true,
 *   status: "Completed",
 * }
 */
export const projects: Project[] = [];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Planned fields shown in the honest "Coming Soon" state without inventing work. */
export const upcomingProjectBlueprint = [
  "Full-stack MERN web applications",
  "Responsive UI/UX interface builds",
  "API & database integration practice",
  "Detailed write-ups covering role, challenges, and solutions",
];
