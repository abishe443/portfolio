import type { Project } from "@/types/portfolio";

type FeaturedProject = Pick<Project, "slug" | "title" | "category" | "summary" | "image" | "imageAlt" | "liveUrl" | "sourceUrl" | "technologies"> & {
  highlights?: [string, string][];
  caseStudy?: boolean;
  year?: string;
};

export const projects: Project[] = [
  {
    slug: "developer-console",
    title: "Developer Console Portfolio",
    category: "Web development",
    year: "2026",
    summary:
      "My personal site, with keyboard shortcuts, a small terminal and an interactive portrait.",
    description:
      "Visitors can browse my education and skills, search for a section with Ctrl+K or download my résumé. The same actions are available through touch controls.",
    role: "Portfolio owner and design direction",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    skillsDemonstrated: [
      "Responsive design",
      "Keyboard navigation",
      "Performance profiling",
    ],
    contribution:
      "I chose the console design, requested the interactions and reported lag during testing. Codex assisted with implementation.",
    challenges: "The background was redrawn every time the theme changed.",
    solutions: "Reuse the same canvas and change its opacity with the theme.",
    learned:
      "A single theme change triggered 198 canvas strokes. Measuring them showed where to cut unnecessary work.",
    sourceUrl: "https://github.com/abishe443/portfolio",
    liveUrl: "https://portfolio-seven-phi-41.vercel.app",
    image: "/images/projects/console-studio.png",
    imageAlt:
      "Screenshot of Abishek Khanal's developer console portfolio homepage in dark mode",
    featured: false,
    status: "In Progress",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "nepal-360",
    title: "NEPAL 360",
    category: "Travel & culture",
    summary:
      "Explore Nepal from the lakes of Pokhara to the peaks of the Himalayas. Browse destination guides or use the interactive map to find places to visit.",
    image: "/images/projects/nepal-360.png",
    imageAlt: "NEPAL 360 homepage featuring Manaslu and a selection of destinations",
    liveUrl: "https://mobile-app-pink-phi.vercel.app/",
    technologies: [],
    highlights: [
      ["Explore", "Browse nature, adventure and culture guides."],
      ["Map", "Find destinations across Nepal."],
    ],
  },
  ...projects.filter((project) => project.featured).map((project) => ({ ...project, caseStudy: true })),
];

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
