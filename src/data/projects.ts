import type { Project } from "@/types/portfolio";

type FeaturedProject = Pick<Project, "slug" | "title" | "category" | "summary" | "image" | "imageAlt" | "liveUrl" | "sourceUrl" | "technologies"> & {
  highlights?: [string, string][];
  caseStudy?: boolean;
  year?: string;
};

type TravelGuide = FeaturedProject & {
  featured: true;
  liveUrl: string;
  walkthrough: { title: string; text: string; path: string; link: string }[];
};

export const projects: (Project | TravelGuide)[] = [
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
    liveUrl: "https://www.abishekkhanal.com.np",
    image: "/images/projects/console-studio.png",
    imageAlt:
      "Screenshot of Abishek Khanal's developer console portfolio homepage in dark mode",
    featured: false,
    status: "In Progress",
  },
  {
    slug: "nepal-360",
    title: "NEPAL 360",
    category: "Travel & culture",
    summary:
      "Explore Nepal from the lakes of Pokhara to the peaks of the Himalayas. Browse destination guides or use the interactive map to find places to visit.",
    image: "/images/projects/nepal-360.png",
    imageAlt: "NEPAL 360 homepage featuring Manaslu and a selection of destinations",
    liveUrl: "https://nepal360.abishekkhanal.com.np/",
    technologies: [],
    featured: true,
    walkthrough: [
      {
        title: "Find a place on the map",
        text: "Start with Pokhara. If you know the city but not the district, open Gandaki Province and look for Kaski. Select the district to see nearby landmarks and local dishes. The same map covers all 77 districts across Nepal’s seven provinces.",
        path: "/map",
        link: "Open the district map",
      },
      {
        title: "Compare two treks near Pokhara",
        text: "The Annapurna Base Camp and Ghorepani Poon Hill routes both appear in the trekking guide. Compare their starting points, durations and elevations before choosing which route to research in more detail.",
        path: "/adventure",
        link: "Compare trekking routes",
      },
      {
        title: "Explore the stories behind the places",
        text: "For a different way to plan a day in the Kathmandu Valley, look up Bhaktapur Durbar Square and then read about Biska Jatra. The culture guide connects places with the festivals, food and craft traditions that give them meaning.",
        path: "/culture",
        link: "Browse culture and heritage",
      },
    ],
    highlights: [
      ["Explore", "Browse nature, adventure and culture guides."],
      ["Map", "Find destinations across Nepal."],
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  ...projects.filter((project) => project.featured).map((project) => ({ ...project, caseStudy: true })),
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
