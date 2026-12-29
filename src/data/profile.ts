import type { ContactChannel, PortfolioConfig } from "@/types/portfolio";

/**
 * Verified live production URL fallback while custom domain DNS is pending.
 * Set NEXT_PUBLIC_SITE_URL in your environment (e.g. https://www.abishekkhanal.com.np
 * once DNS points to Vercel) to override canonical, sitemap, robots, OG, and JSON-LD URLs.
 */
const VERIFIED_PRODUCTION_URL = "https://portfolio-seven-phi-41.vercel.app";

export const siteConfig = {
  /** Public canonical URL read from NEXT_PUBLIC_SITE_URL, falling back to verified live URL. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    VERIFIED_PRODUCTION_URL,
  language: "en",
  titleTemplate: "%s | Abishek Khanal",
  defaultTitle: "Abishek Khanal — BIT Student & Aspiring Web Developer",
  description:
    "Personal portfolio of Abishek Khanal, a BIT student at Mahendra Morang Adarsha Multiple Campus learning full-stack MERN web development and UI/UX design.",
  keywords: [
    "Abishek Khanal",
    "BIT Student",
    "Aspiring Web Developer",
    "MERN Stack",
    "Web Development",
    "UI/UX Design",
    "React",
    "Node.js",
    "MongoDB",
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
  projectsMode: "showcase",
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

  introduction: "I’m learning full-stack web development with the MERN stack and exploring how thoughtful UI/UX shapes everyday interactions.",
  about: {
    lead: "I’m a Bachelor of Information Technology student interested in how websites work, from the interface to the database.",
    paragraphs: ["My coursework covers programming and databases. I’m putting those foundations into practice with React, Node.js and MongoDB."],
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
    src: "/images/abishek-studio.png",
    alt: "Portrait of Abishek Khanal against a dark teal backdrop",
    isAvailable: true,
  },

  /**
   * CV / Resume download configuration.
   * To enable downloads: save your PDF to /public/cv/abishek-khanal-cv.pdf
   * and rebuild the website.
   */
  cv: {
    filePath: "/cv/abishek-khanal-cv.pdf",
    label: "Download CV",
    placeholderLabel: "CV Coming Soon",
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
      value: "https://www.linkedin.com/in/abishek-khanal-642293368",
    },
    { id: "facebook", label: "Facebook", value: "https://www.facebook.com/abishek.khanal.908" },
    { id: "instagram", label: "Instagram", value: "https://www.instagram.com/a.bishk/" },
    { id: "youtube", label: "YouTube", value: "" },
    { id: "tiktok", label: "TikTok", value: "https://www.tiktok.com/@zoro_.444" },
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
