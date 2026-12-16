// Client-safe constants and helpers shared by the pages and the server functions.

export const EXPERIENCE_LEVELS = [
  "Student or fresher",
  "1–3 years",
  "4–8 years",
  "9+ years",
] as const;
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export const FRESHER_LEVEL: ExperienceLevel = "Student or fresher";

/** Freshers have no previous job, so the resume flow asks for the job they are aiming for instead. */
export function isFresher(level: ExperienceLevel | "" | null | undefined): boolean {
  return level === FRESHER_LEVEL;
}

export function roleQuestion(level: ExperienceLevel | "" | null | undefined) {
  return isFresher(level)
    ? {
        heading: "Target job information",
        label: "Which job role are you targeting?",
        placeholder: "e.g. Software developer, Marketing trainee, Data analyst",
        short: "Target role",
        missing: "Please enter your target job role.",
      }
    : {
        heading: "Previous job information",
        label: "What was your previous job role?",
        placeholder: "e.g. Sales executive, Intern, Software engineer",
        short: "Previous role",
        missing: "Please enter your previous job role.",
      };
}

export const MAX_SKILLS = 15;
export const MAX_SKILL_CHARS = 40;

/** Adds typed skills (comma separated allowed) to the list: trimmed, no duplicates, capped. */
export function addSkills(current: string[], input: string): string[] {
  const next = [...current];
  for (const raw of input.split(",")) {
    const skill = raw.trim().replace(/\s+/g, " ").slice(0, MAX_SKILL_CHARS);
    if (!skill) continue;
    if (next.some((s) => s.toLowerCase() === skill.toLowerCase())) continue;
    if (next.length >= MAX_SKILLS) break;
    next.push(skill);
  }
  return next;
}

export const CAREER_FIELDS = [
  "Technology",
  "Business & Management",
  "Marketing & Sales",
  "Design & Creative",
  "Finance",
  "Healthcare",
  "Education",
] as const;
export type CareerField = (typeof CAREER_FIELDS)[number];

export type CheckStatus = "ok" | "warn" | "bad";
export interface CheckItem {
  status: CheckStatus;
  message: string;
}

export interface CompanyMatch {
  name: string;
  domain: string;
  matchPercentage: number;
  suitableRoles: string[];
  reason: string;
  missingSkills: string[];
}

export interface ResumeReviewData {
  mistakes: string[];
  improvements: string[];
  suggestions: string[];
  missingSkills: string[];
  missing: string[];
  weak: string[];
  good: string[];
}

export const MIN_RESUME_CHARS = 40;
export const MAX_RESUME_CHARS = 30000;
export const MAX_UPLOAD_BYTES = 6 * 1024 * 1024;

/** Headline shown next to a resume score (thresholds from the original site). */
export function scoreLabel(score: number): string {
  if (score >= 75) return "Strong resume";
  if (score >= 50) return "Good start, needs work";
  return "Needs major improvements";
}

export function clampScore(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/* ---------- Missing resume details the user can fill in before the rewrite ---------- */

export const DETAIL_KEYS = [
  "summary",
  "skills",
  "experience",
  "projects",
  "education",
  "certifications",
  "achievements",
] as const;
export type DetailKey = (typeof DETAIL_KEYS)[number];

export const DETAIL_FIELDS: Record<DetailKey, { label: string; placeholder: string }> = {
  summary: {
    label: "Professional summary",
    placeholder:
      "e.g. Final-year B.Tech student passionate about building web apps, looking for a developer role.",
  },
  skills: { label: "Skills", placeholder: "e.g. Python, SQL, Excel, Communication, Teamwork" },
  experience: {
    label: "Work experience",
    placeholder:
      "e.g. Sales Intern, ABC Pvt Ltd, Jun–Aug 2025 — handled 40+ customer calls a day, closed 12 deals.",
  },
  projects: {
    label: "Projects",
    placeholder:
      "e.g. Expense Tracker app (React, Firebase) — used by 200 students, cut tracking time by half.",
  },
  education: {
    label: "Education",
    placeholder: "e.g. B.Com, Delhi University, 2022–2025, 8.1 CGPA",
  },
  certifications: {
    label: "Certifications",
    placeholder: "e.g. Google Data Analytics Certificate (Coursera), 2025",
  },
  achievements: {
    label: "Achievements",
    placeholder: "e.g. Won 1st place in college hackathon; Employee of the Month, March 2025",
  },
};

export const MAX_DETAIL_CHARS = 1500;

export interface ExtraDetail {
  field: DetailKey;
  text: string;
}

/** Keeps only the details the user actually filled in for the boxes shown, trimmed and size-limited. */
export function collectDetails(
  values: Partial<Record<DetailKey, string>>,
  shown: DetailKey[],
): ExtraDetail[] {
  const out: ExtraDetail[] = [];
  for (const field of DETAIL_KEYS) {
    if (!shown.includes(field)) continue;
    const text = (values[field] ?? "").trim().slice(0, MAX_DETAIL_CHARS);
    if (text) out.push({ field, text });
  }
  return out;
}
