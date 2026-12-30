export type ProficiencyLevel =
  | "Currently Learning"
  | "Familiar"
  | "Working Knowledge"
  | "Proficient";

export type SkillCategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "programming"
  | "cloud"
  | "video"
  | "tools"
  | "interpersonal";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryId;
  /** Optional confirmed proficiency level. Leave undefined for soft skills/core strengths. */
  level?: ProficiencyLevel;
  /** Optional short context describing how the skill is applied. */
  note?: string;
  /** Optional slug matching an entry in src/data/projects.ts once real projects are added. */
  projectSlug?: string;
  /** Optional public URL to a certificate, repo, or example proving this skill. */
  proofUrl?: string;
  /** Optional flag for primary spotlight skills shown in the hero. */
  featured?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  isCoreStrength?: boolean;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  /** Unique URL-safe slug used for /projects/[slug] */
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  /** Path inside /public (e.g. "/images/projects/my-app.png") */
  image?: string;
  imageAlt?: string;
  year: string;
  role: string;
  technologies: string[];
  skillsDemonstrated: string[];
  contribution: string;
  challenges: string;
  solutions: string;
  learned?: string;
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
  status?: "Completed" | "In Progress" | "Archived";
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  /** Keep empty string until confirmed to display an honest editable placeholder. */
  institution: string;
  location: string;
  period: string;
  status?: "In Progress" | "Completed";
  coursework: string[];
  milestones: string[];
  note?: string;
}

export interface JourneyMilestone {
  id: string;
  /** Honest label such as "Current", "Ongoing", or a confirmed year once added. */
  timeframe: string;
  title: string;
  phase: "Education" | "Learning" | "Milestone" | "Cloud computing" | "Creative work";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Internship" | "Freelance" | "Volunteer" | "Part-Time" | "Full-Time" | "Activity";
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "Award" | "Certificate" | "Competition" | "Recognition" | "Milestone";
  description: string;
  credentialUrl?: string;
}

export interface ContactChannel {
  id: "email" | "github" | "linkedin" | "instagram" | "facebook" | "youtube" | "tiktok";
  label: string;
  /** Leave empty until you are ready to publish your real address/URL. */
  value: string;
  /** Display hint shown only while value is empty. */
  placeholderText?: string;
  hrefPrefix?: string;
}

export interface PortfolioConfig {
  showExperience: boolean;
  showAchievements: boolean;
  showLocation: boolean;
  /**
   * "coming-soon" keeps the honest upcoming-work state while projects[] is empty.
   * Switch to "showcase" (or simply add items to src/data/projects.ts) when ready.
   */
  projectsMode: "coming-soon" | "showcase";
}
