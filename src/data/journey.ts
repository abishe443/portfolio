import type { JourneyMilestone } from "@/types/portfolio";

/**
 * Only accurate, non-invented milestones are listed here.
 * Replace `timeframe` labels with confirmed dates/years whenever you prefer.
 */
export const journey: JourneyMilestone[] = [
  {
    id: "started-bit",
    timeframe: "Foundation",
    title: "Pursuing Bachelor of Information Technology (BIT)",
    phase: "Education",
    description:
      "Studying core IT fundamentals, programming concepts (C, C++, Java, Python), and database basics with SQL.",
  },
  {
    id: "exploring-mern",
    timeframe: "Ongoing",
    title: "Building Web Development Foundations",
    phase: "Learning",
    description:
      "Getting familiar with HTML5, CSS3, JavaScript, TypeScript, Tailwind CSS, the MERN stack (MongoDB, Express.js, React, Node.js), and UI/UX Design principles.",
  },
  {
    id: "portfolio-launch",
    timeframe: "Current",
    title: "Launching This Personal Portfolio",
    phase: "Milestone",
    description:
      "Establishing an honest, structured space to document my learning journey and showcase future web development projects as I build them.",
  },
];
