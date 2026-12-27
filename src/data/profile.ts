import type { ContactChannel, PortfolioConfig } from "@/types/portfolio";

export const siteConfig = {
  /** Public canonical URL read from NEXT_PUBLIC_SITE_URL (never hardcoded to a fake domain). */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "",
  language: "en",
  titleTemplate: "%s | Abishek Khanal",
  defaultTitle: "Abishek Khanal — BIT Student & Aspiring Web Developer",
  description:
    "Personal portfolio of Abishek Khanal, a Bachelor of Information Technology (BIT) student building a foundation in web development with the MERN stack and UI/UX design.",
  keywords: [
    "Abishek Khanal",
    "BIT Student",
    "Aspiring Web Developer",
    "Web Development",
    "MERN Stack",
    "UI/UX Design",
    "Problem Solver",
    "Lifelong Learner",
    "Portfolio",
  ],
};

/**
 * Toggle optional sections here once you have real details to publish.
 * Keeping empty sections hidden preserves honesty and avoids blank layouts.
 */
export const portfolioConfig: PortfolioConfig = {
  showExperience: false,
  showAchievements: false,
  showLocation: false,
  projectsMode: "coming-soon",
};

export const profile = {
  fullName: "Abishek Khanal",
  displayName: "Abishek Khanal",
  monogram: "AK",
  brandName: "Abishek Khanal",
  role: "BIT Student & Aspiring Web Developer",
  currentIdentity: "Student",
  careerGoal: "Web Developer",
  primaryFocus: "MERN Stack & UI/UX Design",

  /** Approved hero introduction */
  introduction:
    "I'm Abishek Khanal, a Bachelor of Information Technology student building my foundation in web development with the MERN stack and a growing interest in thoughtful UI/UX design.",

  /** Approved About copy — strictly grounded in confirmed facts */
  about: {
    lead: "I'm a Bachelor of Information Technology (BIT) student focused on becoming a capable, well-rounded web developer.",
    paragraphs: [
      "Right now, I'm building my foundation across full-stack web development—with a particular focus on the MERN stack (MongoDB, Express.js, React, and Node.js)—alongside core programming fundamentals in JavaScript, TypeScript, Python, C, C++, Java, and SQL.",
      "I also have a growing interest in UI/UX design, because good software should feel clear, accessible, and easy to use—not just work behind the scenes. As I continue my studies, I'm working toward my first real-world projects and opportunities to learn in collaborative environments.",
    ],
    /** Leave empty until you want to write your own personal values statement. */
    personalNotePlaceholder:
      "Editable placeholder: Add a sentence or two about your personal values, study focus, or what kinds of web problems interest you most.",
  },

  /** Approved brand identity tags */
  identityTags: [
    "BIT Student",
    "Aspiring Web Developer",
    "Web Development",
    "MERN Stack",
    "UI/UX Design",
    "Problem Solver",
    "Lifelong Learner",
  ],

  /** Optional public location (hidden when portfolioConfig.showLocation is false) */
  location: {
    city: "",
    country: "",
    placeholder: "City, Country (Editable Placeholder)",
  },

  /**
   * Profile photograph configuration.
   * To add your photo: save it to /public/images/profile.jpg,
   * update `src`, and set `isAvailable: true`.
   */
  avatar: {
    src: "/images/profile.jpg",
    alt: "Portrait of Abishek Khanal",
    isAvailable: true,
  },

  /**
   * CV / Resume download configuration.
   * To enable downloads: save your PDF to /public/cv/abishek-khanal-cv.pdf
   * and set `isAvailable: true`.
   */
  cv: {
    filePath: "/cv/abishek-khanal-cv.pdf",
    label: "Download CV",
    placeholderLabel: "CV Coming Soon",
    isAvailable: false,
  },

  /** Public contact and social channels (replace empty strings when ready). */
  contactChannels: [
    {
      id: "email",
      label: "Email",
      value: "abishekkhanal144@gmail.com",
      placeholderText: "you@example.com (editable placeholder)",
      hrefPrefix: "mailto:",
    },
    {
      id: "github",
      label: "GitHub",
      value: "https://github.com/abishe443",
      placeholderText: "github.com/your-username (editable placeholder)",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "",
      placeholderText: "linkedin.com/in/your-profile (editable placeholder)",
    },
  ] satisfies ContactChannel[],

  footerStatement:
    "Focused on learning the fundamentals well, building honestly, and growing into a thoughtful web developer.",
};

export const navigationItems = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "education", label: "Education", href: "#education" },
  { id: "journey", label: "Journey", href: "#journey" },
  ...(portfolioConfig.showExperience
    ? [{ id: "experience", label: "Experience", href: "#experience" }]
    : []),
  ...(portfolioConfig.showAchievements
    ? [{ id: "achievements", label: "Achievements", href: "#achievements" }]
    : []),
  { id: "contact", label: "Contact", href: "#contact" },
];
