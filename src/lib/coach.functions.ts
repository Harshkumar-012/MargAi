import {
  saveResumeAnalysis,
  saveImprovedResume,
} from "./db/resume.repository";

import { saveCareerGuidance } from "./db/career.repository";
import { requireVerifiedUser } from "./supabase/auth.server";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  CAREER_FIELDS,
  DETAIL_KEYS,
  EXPERIENCE_LEVELS,
  MAX_DETAIL_CHARS,
  MAX_RESUME_CHARS,
  MAX_SKILLS,
  MAX_SKILL_CHARS,
  MIN_RESUME_CHARS,
  clampScore,
  countWords,
} from "./coach.shared";

const companyMatchSchema = z.object({
  name: z.string(),
  domain: z.string(),
  matchPercentage: z.number(),
  suitableRoles: z.array(z.string()),
  reason: z.string(),
  missingSkills: z.array(z.string()),
});

const companyMatchJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["name", "domain", "matchPercentage", "suitableRoles", "reason", "missingSkills"],
  properties: {
    name: { type: "string" },
    domain: {
      type: "string",
      description: "Company website domain like google.com or infosys.com",
    },
    matchPercentage: { type: "number" },
    suitableRoles: { type: "array", items: { type: "string" } },
    reason: { type: "string" },
    missingSkills: { type: "array", items: { type: "string" } },
  },
};

/* ---------- 1. Extract text from PDF or image ---------- */

const extractInput = z.object({
  fileName: z.string().min(1).max(200),
  mimeType: z.enum(["application/pdf", "image/png", "image/jpeg", "image/webp"]),
  base64: z.string().min(20).max(9_000_000),
});

export const extractResumeText = createServerFn({ method: "POST" })
  .inputValidator(extractInput)
  .handler(async ({ data }) => {
    await requireVerifiedUser();
    const { extractTextFromFile } = await import("./ai/gateway.server");
    const text = await extractTextFromFile(data);
    return { text };
  });

/* ---------- 2. Analyze resume + Best Company Matches ---------- */

const analyzeInput = z.object({
  resumeText: z.string().min(MIN_RESUME_CHARS).max(MAX_RESUME_CHARS),
  experienceLevel: z.enum(EXPERIENCE_LEVELS).nullable().optional(),
  previousRole: z.string().max(120).nullable().optional(),
});

const analyzeResultSchema = z.object({
  score: z.number(),
  review: z.object({
    mistakes: z.array(z.string()),
    improvements: z.array(z.string()),
    suggestions: z.array(z.string()),
    missingSkills: z.array(z.string()),
    missing: z.array(z.string()),
    weak: z.array(z.string()),
    good: z.array(z.string()),
  }),
  companyMatches: z.array(companyMatchSchema),
  levelTips: z.array(z.string()),
  roleTips: z.array(z.string()),
  keywords: z.array(z.string()),
  missingDetails: z.array(
    z.object({
      field: z.enum(DETAIL_KEYS),
      question: z.string(),
    }),
  ),
});

const analyzeJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "score",
    "review",
    "companyMatches",
    "levelTips",
    "roleTips",
    "keywords",
    "missingDetails",
  ],
  properties: {
    score: { type: "number" },
    review: {
      type: "object",
      additionalProperties: false,
      required: [
        "mistakes",
        "improvements",
        "suggestions",
        "missingSkills",
        "missing",
        "weak",
        "good",
      ],
      properties: {
        mistakes: { type: "array", items: { type: "string" } },
        improvements: { type: "array", items: { type: "string" } },
        suggestions: { type: "array", items: { type: "string" } },
        missingSkills: { type: "array", items: { type: "string" } },
        missing: { type: "array", items: { type: "string" } },
        weak: { type: "array", items: { type: "string" } },
        good: { type: "array", items: { type: "string" } },
      },
    },
    companyMatches: { type: "array", items: companyMatchJsonSchema },
    levelTips: { type: "array", items: { type: "string" } },
    roleTips: { type: "array", items: { type: "string" } },
    keywords: { type: "array", items: { type: "string" } },
    missingDetails: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["field", "question"],
        properties: {
          field: { type: "string", enum: [...DETAIL_KEYS] },
          question: { type: "string" },
        },
      },
    },
  },
};

export const analyzeResume = createServerFn({ method: "POST" })
  .inputValidator(analyzeInput)
  .handler(async ({ data }) => {
    const user = await requireVerifiedUser();
    const { runStructuredJson } = await import("./ai/gateway.server");
    const instructions = [
      "You are MargAi, a concise, practical AI resume analyst and career coach.",
      "Analyze the candidate's skills, education, projects, experience, certifications, and technical knowledge.",
      "Detect spelling mistakes, formatting issues, missing skills, weak sections, and missing information.",
      "Keep EVERY bullet in review.mistakes, review.improvements, review.suggestions, review.missingSkills, review.missing, review.weak, and review.good to ONE short, clear, actionable line (under 18 words). Never write long paragraphs.",
      "For companyMatches: suggest at least 5 real, relevant companies where the candidate's current skills and qualifications fit best (sorted highest matchPercentage first, realistic estimates 45–96). Include domain (e.g. 'tcs.com', 'stripe.com'), suitableRoles (2–3 roles), a short 1-sentence reason, and missingSkills (2–4 concise skills).",
      "For missingDetails: list only sections genuinely missing or thin in the resume so the user can fill them in before rewriting.",
    ].join(" ");

    const prompt = [
      data.experienceLevel ? `Experience level: ${data.experienceLevel}` : null,
      data.previousRole ? `Role context: ${data.previousRole}` : null,
      "Resume text:",
      data.resumeText,
    ]
      .filter(Boolean)
      .join("\n");

    const raw = await runStructuredJson({
      name: "resume_analysis",
      instructions,
      prompt,
      jsonSchema: analyzeJsonSchema,
      validator: analyzeResultSchema,
    });

    const result = {
  ...raw,
  score: clampScore(raw.score),
  words: countWords(data.resumeText),
  companyMatches: raw.companyMatches
    .map((c) => ({
      ...c,
      matchPercentage: clampScore(c.matchPercentage),
    }))
    .sort((a, b) => b.matchPercentage - a.matchPercentage),
};

await saveResumeAnalysis(
  user.id,
  data.resumeText,
  result.score,
  result.review,
  result.companyMatches,
);

return result;
  });

/* ---------- 3. Rewrite / improve resume ---------- */

const improveInput = z.object({
  resumeText: z.string().min(MIN_RESUME_CHARS).max(MAX_RESUME_CHARS),
  targetJob: z.string().max(120).nullable().optional(),
  experienceLevel: z.enum(EXPERIENCE_LEVELS).nullable().optional(),
  extraDetails: z
    .array(
      z.object({
        field: z.enum(DETAIL_KEYS),
        text: z.string().max(MAX_DETAIL_CHARS),
      }),
    )
    .optional(),
});


const resumeDataSchema = z.object({
  name: z.string(),
  title: z.string(),
  location: z.string(),
  email: z.string(),
  phone: z.string(),
  github: z.string(),
  linkedin: z.string(),
  summary: z.string(),

  education: z.array(
    z.object({
      institution: z.string(),
      degree: z.string(),
      location: z.string(),
      date: z.string(),
      details: z.array(z.string()),
    }),
  ),

  experience: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      date: z.string(),
      bullets: z.array(z.string()),
    }),
  ),

  projects: z.array(
    z.object({
      name: z.string(),
      description: z.string(),
      bullets: z.array(z.string()),
    }),
  ),

  certifications: z.array(z.string()),
  achievements: z.array(z.string()),

  technicalSkills: z.array(
    z.object({
      category: z.string(),
      skills: z.array(z.string()),
    }),
  ),
});

const improveResultSchema = z.object({
  score: z.number(),
  topFixes: z.array(
    z.object({
      status: z.enum(["ok", "warn", "bad"]),
      message: z.string(),
    }),
  ),
  rewrittenResume: z.string(),
  resumeData: resumeDataSchema,
});



const resumeDataJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "name", "title", "location", "email", "phone",
    "github", "linkedin", "summary", "education",
    "experience", "projects", "certifications",
    "achievements", "technicalSkills",
  ],
  properties: {
    name: { type: "string" },
    title: { type: "string" },
    location: { type: "string" },
    email: { type: "string" },
    phone: { type: "string" },
    github: { type: "string" },
    linkedin: { type: "string" },
    summary: { type: "string" },

    education: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["institution", "degree", "location", "date", "details"],
        properties: {
          institution: { type: "string" },
          degree: { type: "string" },
          location: { type: "string" },
          date: { type: "string" },
          details: { type: "array", items: { type: "string" } },
        },
      },
    },

    experience: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["company", "role", "date", "bullets"],
        properties: {
          company: { type: "string" },
          role: { type: "string" },
          date: { type: "string" },
          bullets: { type: "array", items: { type: "string" } },
        },
      },
    },

    projects: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["name", "description", "bullets"],
        properties: {
          name: { type: "string" },
          description: { type: "string" },
          bullets: { type: "array", items: { type: "string" } },
        },
      },
    },

    certifications: {
      type: "array",
      items: { type: "string" },
    },

    achievements: {
      type: "array",
      items: { type: "string" },
    },

    technicalSkills: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["category", "skills"],
        properties: {
          category: { type: "string" },
          skills: { type: "array", items: { type: "string" } },
        },
      },
    },
  },
};

const improveJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["score", "topFixes", "rewrittenResume", "resumeData"],
  properties: {
    score: { type: "number" },

    topFixes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["status", "message"],
        properties: {
          status: {
            type: "string",
            enum: ["ok", "warn", "bad"],
          },
          message: { type: "string" },
        },
      },
    },

    rewrittenResume: { type: "string" },
    resumeData: resumeDataJsonSchema,
  },
};


export const improveResume = createServerFn({ method: "POST" })
  .inputValidator(improveInput)
  .handler(async ({ data }) => {
   const user = await requireVerifiedUser();
    const { runStructuredJson } = await import("./ai/gateway.server");
    const extraBlock = data.extraDetails?.length
      ? `Additional true details provided by the candidate:\n${data.extraDetails.map((d) => `- ${d.field}: ${d.text}`).join("\n")}`
      : null;

    const prompt = [
      data.experienceLevel ? `Experience level: ${data.experienceLevel}` : null,
      data.targetJob ? `Target job: ${data.targetJob}` : null,
      extraBlock,
      "Original resume:",
      data.resumeText,
    ]
      .filter(Boolean)
      .join("\n\n");

    const raw = await runStructuredJson({
      name: "resume_rewrite",
      instructions:
      "You are MargAi, an expert resume writer. Improve the candidate's resume using only truthful facts from the original resume and additional details provided. Never invent employers, degrees, contact details, dates, skills, or achievements. Return an updated score (0–100), 4–6 concise topFixes, a complete ATS-friendly rewrittenResume in plain text, and resumeData structured according to the provided schema. Put information into the correct sections. If any information is missing, return an empty string or empty array instead of inventing it. Keep the resumeData consistent with rewrittenResume.",      prompt,
      jsonSchema: improveJsonSchema,
      validator: improveResultSchema,
    });

    const result = {
  ...raw,
  score: clampScore(raw.score),
  words: countWords(raw.rewrittenResume),
};

await saveImprovedResume(
  user.id,
  result.rewrittenResume,
);

return result;
  });

/* ---------- 4. Career guidance by field & level ---------- */

const careerInput = z.object({
  field: z.enum(CAREER_FIELDS),
  level: z.enum(EXPERIENCE_LEVELS),
  skills: z.array(z.string().max(MAX_SKILL_CHARS)).max(MAX_SKILLS),
  goal: z.string().max(300).nullable().optional(),
});

const careerResultSchema = z.object({
  summary: z.string(),
  strengths: z.array(z.string()),
  roles: z.array(z.object({ title: z.string(), why: z.string() })),
  focus: z.array(z.string()),
  nextMoves: z.array(z.string()),
  skills: z.array(z.string()),
});

const careerJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "strengths", "roles", "focus", "nextMoves", "skills"],
  properties: {
    summary: { type: "string" },
    strengths: { type: "array", items: { type: "string" } },
    roles: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "why"],
        properties: { title: { type: "string" }, why: { type: "string" } },
      },
    },
    focus: { type: "array", items: { type: "string" } },
    nextMoves: { type: "array", items: { type: "string" } },
    skills: { type: "array", items: { type: "string" } },
  },
};

export const careerGuidance = createServerFn({ method: "POST" })
  .inputValidator(careerInput)
  .handler(async ({ data }) => {
    const user = await requireVerifiedUser();
    const { runStructuredJson } = await import("./ai/gateway.server");
    const prompt = [
      `Field: ${data.field}`,
      `Experience level: ${data.level}`,
      data.skills.length
        ? `Current skills: ${data.skills.join(", ")}`
        : "Current skills: none listed",
      data.goal ? `Goal: ${data.goal}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const result = await runStructuredJson({
  name: "career_guidance_plan",
  instructions:
    "You are MargAi, a clear, encouraging career coach. Create a concise, practical career plan tailored to the user's field, level, skills, and goal. Keep every point short and actionable.",
  prompt,
  jsonSchema: careerJsonSchema,
  validator: careerResultSchema,
});

await saveCareerGuidance(user.id, result);

return result;
  });

/* ---------- 5. Personalized career guidance from uploaded resume ---------- */

const resumeCareerInput = z.object({
  resumeText: z.string().min(MIN_RESUME_CHARS).max(MAX_RESUME_CHARS),
  goal: z.string().max(300).nullable().optional(),
});

const resumeCareerResultSchema = z.object({
  currentSkillLevel: z.string(),
  summary: z.string(),
  roadmap: z.object({
    careerPaths: z.array(z.object({ title: z.string(), why: z.string() })),
    relevantRoles: z.array(z.object({ title: z.string(), why: z.string() })),
    skillsToImprove: z.array(z.string()),
    technologiesToLearn: z.array(z.string()),
    learningSteps: z.array(z.object({ step: z.string(), title: z.string(), details: z.string() })),
    certifications: z.array(z.string()),
    projects: z.array(z.string()),
  }),
  companyMatches: z.array(companyMatchSchema),
  recommendations: z.object({
    bestCareerPath: z.string(),
    entryLevelJobsAndInternships: z.array(z.string()),
    skillsToLearnNext: z.array(z.string()),
    projectsToBuild: z.array(z.string()),
    shortTermGoals: z.array(z.string()),
    longTermGoals: z.array(z.string()),
  }),
});

const resumeCareerJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["currentSkillLevel", "summary", "roadmap", "companyMatches", "recommendations"],
  properties: {
    currentSkillLevel: { type: "string" },
    summary: { type: "string" },
    roadmap: {
      type: "object",
      additionalProperties: false,
      required: [
        "careerPaths",
        "relevantRoles",
        "skillsToImprove",
        "technologiesToLearn",
        "learningSteps",
        "certifications",
        "projects",
      ],
      properties: {
        careerPaths: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            required: ["title", "why"],
            properties: { title: { type: "string" }, why: { type: "string" } },
          },
        },
        relevantRoles: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            required: ["title", "why"],
            properties: { title: { type: "string" }, why: { type: "string" } },
          },
        },
        skillsToImprove: { type: "array", items: { type: "string" } },
        technologiesToLearn: { type: "array", items: { type: "string" } },
        learningSteps: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            required: ["step", "title", "details"],
            properties: {
              step: { type: "string" },
              title: { type: "string" },
              details: { type: "string" },
            },
          },
        },
        certifications: { type: "array", items: { type: "string" } },
        projects: { type: "array", items: { type: "string" } },
      },
    },
    companyMatches: { type: "array", items: companyMatchJsonSchema },
    recommendations: {
      type: "object",
      additionalProperties: false,
      required: [
        "bestCareerPath",
        "entryLevelJobsAndInternships",
        "skillsToLearnNext",
        "projectsToBuild",
        "shortTermGoals",
        "longTermGoals",
      ],
      properties: {
        bestCareerPath: { type: "string" },
        entryLevelJobsAndInternships: { type: "array", items: { type: "string" } },
        skillsToLearnNext: { type: "array", items: { type: "string" } },
        projectsToBuild: { type: "array", items: { type: "string" } },
        shortTermGoals: { type: "array", items: { type: "string" } },
        longTermGoals: { type: "array", items: { type: "string" } },
      },
    },
  },
};

export const careerGuidanceFromResume = createServerFn({ method: "POST" })
  .inputValidator(resumeCareerInput)
  .handler(async ({ data }) => {
    const user = await requireVerifiedUser();
    const { runStructuredJson } = await import("./ai/gateway.server");
    const raw = await runStructuredJson({
      name: "resume_career_guidance",
      instructions: [
  "You are MargAi, a practical AI career advisor.",
  "Analyze the candidate's uploaded resume (skills, education, projects, experience, certifications).",
  "Consider the candidate's personal career goal when generating all career recommendations.",
  "If a career goal is provided, prioritize career paths, relevant roles, technologies, projects and learning steps that help achieve that goal.",
  "Compare the candidate's current skills with the skills required for their target career.",
  "If the goal is unrealistic for the current skill level, provide a practical step-by-step path to reach it.",
  "If no goal is provided, recommend the most suitable career direction based on the resume.",
  "Provide: (1) currentSkillLevel and a short 1-2 sentence summary, (2) a personalized career roadmap with suitable careerPaths, relevantRoles, skillsToImprove, technologiesToLearn, 4-5 clear step-by-step learningSteps, certifications, and projects, (3) at least 5 real, relevant companyMatches sorted highest matchPercentage first (realistic estimates 45-96) with domain, suitableRoles, a short reason, and missingSkills, and (4) personalized recommendations including bestCareerPath, entryLevelJobsAndInternships, skillsToLearnNext, projectsToBuild, shortTermGoals, and longTermGoals.",
  "Keep all points concise, clear, and actionable."
].join(" "),
prompt: [
  data.goal ? `Candidate's career goal: ${data.goal}` : "Candidate has not specified a career goal.",
  "Resume text:",
  data.resumeText
].join("\n\n"),
      jsonSchema: resumeCareerJsonSchema,
      validator: resumeCareerResultSchema,
    });

    const result = {
  ...raw,
  companyMatches: raw.companyMatches
    .map((c) => ({ ...c, matchPercentage: clampScore(c.matchPercentage) }))
    .sort((a, b) => b.matchPercentage - a.matchPercentage),
};

await saveCareerGuidance(user.id, result);

return result;
  });
