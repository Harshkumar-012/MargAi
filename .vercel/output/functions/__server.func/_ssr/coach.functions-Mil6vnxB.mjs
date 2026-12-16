import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { n as createServerRpc, r as requireVerifiedUser, t as createClient } from "./auth.server-BTqSUKXZ.mjs";
import { a as MAX_DETAIL_CHARS, c as clampScore, i as EXPERIENCE_LEVELS, o as MAX_RESUME_CHARS, r as DETAIL_KEYS, t as CAREER_FIELDS, u as countWords } from "./coach.shared-CQxr7UtL.mjs";
import { a as string, i as object, n as array, r as number, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/coach.functions-Mil6vnxB.js
async function saveResumeAnalysis(userId, resumeText, score, review, companyMatches) {
	const supabase = createClient();
	const { data: analysis, error: analysisError } = await supabase.from("resume_analyses").insert({
		user_id: userId,
		resume_text: resumeText,
		score,
		review
	}).select("id").single();
	if (analysisError) throw new Error(`Failed to save resume analysis: ${analysisError.message}`);
	if (companyMatches.length > 0) {
		const { error: matchesError } = await supabase.from("company_matches").insert(companyMatches.map((company) => ({
			analysis_id: analysis.id,
			company_name: company.name,
			match_percentage: company.matchPercentage,
			details: {
				domain: company.domain,
				suitableRoles: company.suitableRoles,
				reason: company.reason,
				missingSkills: company.missingSkills
			}
		})));
		if (matchesError) throw new Error(`Failed to save company matches: ${matchesError.message}`);
	}
	return { id: analysis.id };
}
async function saveImprovedResume(userId, resumeContent) {
	const { data, error } = await createClient().from("improved_resumes").insert({
		user_id: userId,
		resume_content: resumeContent
	}).select("id").single();
	if (error) throw new Error(`Failed to save improved resume: ${error.message}`);
	return { id: data.id };
}
async function saveCareerGuidance(userId, careerData) {
	const { data, error } = await createClient().from("career_guidance").insert({
		user_id: userId,
		career_data: careerData
	}).select("id").single();
	if (error) throw new Error(`Failed to save career guidance: ${error.message}`);
	return { id: data.id };
}
var companyMatchSchema = object({
	name: string(),
	domain: string(),
	matchPercentage: number(),
	suitableRoles: array(string()),
	reason: string(),
	missingSkills: array(string())
});
var companyMatchJsonSchema = {
	type: "object",
	additionalProperties: false,
	required: [
		"name",
		"domain",
		"matchPercentage",
		"suitableRoles",
		"reason",
		"missingSkills"
	],
	properties: {
		name: { type: "string" },
		domain: {
			type: "string",
			description: "Company website domain like google.com or infosys.com"
		},
		matchPercentage: { type: "number" },
		suitableRoles: {
			type: "array",
			items: { type: "string" }
		},
		reason: { type: "string" },
		missingSkills: {
			type: "array",
			items: { type: "string" }
		}
	}
};
var extractInput = object({
	fileName: string().min(1).max(200),
	mimeType: _enum([
		"application/pdf",
		"image/png",
		"image/jpeg",
		"image/webp"
	]),
	base64: string().min(20).max(9e6)
});
var extractResumeText_createServerFn_handler = createServerRpc({
	id: "bd97c3905dc3e537e1ba95477f67aac460b44d7ae419141ccc49e95ef1f1bb51",
	name: "extractResumeText",
	filename: "src/lib/coach.functions.ts"
}, (opts) => extractResumeText.__executeServer(opts));
var extractResumeText = createServerFn({ method: "POST" }).inputValidator(extractInput).handler(extractResumeText_createServerFn_handler, async ({ data }) => {
	await requireVerifiedUser();
	const { extractTextFromFile } = await import("./gateway.server-DKZkJU4_.mjs");
	return { text: await extractTextFromFile(data) };
});
var analyzeInput = object({
	resumeText: string().min(40).max(MAX_RESUME_CHARS),
	experienceLevel: _enum(EXPERIENCE_LEVELS).nullable().optional(),
	previousRole: string().max(120).nullable().optional()
});
var analyzeResultSchema = object({
	score: number(),
	review: object({
		mistakes: array(string()),
		improvements: array(string()),
		suggestions: array(string()),
		missingSkills: array(string()),
		missing: array(string()),
		weak: array(string()),
		good: array(string())
	}),
	companyMatches: array(companyMatchSchema),
	levelTips: array(string()),
	roleTips: array(string()),
	keywords: array(string()),
	missingDetails: array(object({
		field: _enum(DETAIL_KEYS),
		question: string()
	}))
});
var analyzeJsonSchema = {
	type: "object",
	additionalProperties: false,
	required: [
		"score",
		"review",
		"companyMatches",
		"levelTips",
		"roleTips",
		"keywords",
		"missingDetails"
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
				"good"
			],
			properties: {
				mistakes: {
					type: "array",
					items: { type: "string" }
				},
				improvements: {
					type: "array",
					items: { type: "string" }
				},
				suggestions: {
					type: "array",
					items: { type: "string" }
				},
				missingSkills: {
					type: "array",
					items: { type: "string" }
				},
				missing: {
					type: "array",
					items: { type: "string" }
				},
				weak: {
					type: "array",
					items: { type: "string" }
				},
				good: {
					type: "array",
					items: { type: "string" }
				}
			}
		},
		companyMatches: {
			type: "array",
			items: companyMatchJsonSchema
		},
		levelTips: {
			type: "array",
			items: { type: "string" }
		},
		roleTips: {
			type: "array",
			items: { type: "string" }
		},
		keywords: {
			type: "array",
			items: { type: "string" }
		},
		missingDetails: {
			type: "array",
			items: {
				type: "object",
				additionalProperties: false,
				required: ["field", "question"],
				properties: {
					field: {
						type: "string",
						enum: [...DETAIL_KEYS]
					},
					question: { type: "string" }
				}
			}
		}
	}
};
var analyzeResume_createServerFn_handler = createServerRpc({
	id: "8c8b6e99a5f80d50b4e159f2ce9ac0d067c55c582bb02b50c17887334ea874ec",
	name: "analyzeResume",
	filename: "src/lib/coach.functions.ts"
}, (opts) => analyzeResume.__executeServer(opts));
var analyzeResume = createServerFn({ method: "POST" }).inputValidator(analyzeInput).handler(analyzeResume_createServerFn_handler, async ({ data }) => {
	const user = await requireVerifiedUser();
	const { runStructuredJson } = await import("./gateway.server-DKZkJU4_.mjs");
	const raw = await runStructuredJson({
		name: "resume_analysis",
		instructions: [
			"You are MargAi, a concise, practical AI resume analyst and career coach.",
			"Analyze the candidate's skills, education, projects, experience, certifications, and technical knowledge.",
			"Detect spelling mistakes, formatting issues, missing skills, weak sections, and missing information.",
			"Keep EVERY bullet in review.mistakes, review.improvements, review.suggestions, review.missingSkills, review.missing, review.weak, and review.good to ONE short, clear, actionable line (under 18 words). Never write long paragraphs.",
			"For companyMatches: suggest at least 5 real, relevant companies where the candidate's current skills and qualifications fit best (sorted highest matchPercentage first, realistic estimates 45–96). Include domain (e.g. 'tcs.com', 'stripe.com'), suitableRoles (2–3 roles), a short 1-sentence reason, and missingSkills (2–4 concise skills).",
			"For missingDetails: list only sections genuinely missing or thin in the resume so the user can fill them in before rewriting."
		].join(" "),
		prompt: [
			data.experienceLevel ? `Experience level: ${data.experienceLevel}` : null,
			data.previousRole ? `Role context: ${data.previousRole}` : null,
			"Resume text:",
			data.resumeText
		].filter(Boolean).join("\n"),
		jsonSchema: analyzeJsonSchema,
		validator: analyzeResultSchema
	});
	const result = {
		...raw,
		score: clampScore(raw.score),
		words: countWords(data.resumeText),
		companyMatches: raw.companyMatches.map((c) => ({
			...c,
			matchPercentage: clampScore(c.matchPercentage)
		})).sort((a, b) => b.matchPercentage - a.matchPercentage)
	};
	await saveResumeAnalysis(user.id, data.resumeText, result.score, result.review, result.companyMatches);
	return result;
});
var improveInput = object({
	resumeText: string().min(40).max(MAX_RESUME_CHARS),
	targetJob: string().max(120).nullable().optional(),
	experienceLevel: _enum(EXPERIENCE_LEVELS).nullable().optional(),
	extraDetails: array(object({
		field: _enum(DETAIL_KEYS),
		text: string().max(MAX_DETAIL_CHARS)
	})).optional()
});
var improveResultSchema = object({
	score: number(),
	topFixes: array(object({
		status: _enum([
			"ok",
			"warn",
			"bad"
		]),
		message: string()
	})),
	rewrittenResume: string()
});
var improveJsonSchema = {
	type: "object",
	additionalProperties: false,
	required: [
		"score",
		"topFixes",
		"rewrittenResume"
	],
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
						enum: [
							"ok",
							"warn",
							"bad"
						]
					},
					message: { type: "string" }
				}
			}
		},
		rewrittenResume: { type: "string" }
	}
};
var improveResume_createServerFn_handler = createServerRpc({
	id: "576384123f18226b823909ab674030c5df3e9439e118c81afa4c60e9dd407ba8",
	name: "improveResume",
	filename: "src/lib/coach.functions.ts"
}, (opts) => improveResume.__executeServer(opts));
var improveResume = createServerFn({ method: "POST" }).inputValidator(improveInput).handler(improveResume_createServerFn_handler, async ({ data }) => {
	const user = await requireVerifiedUser();
	const { runStructuredJson } = await import("./gateway.server-DKZkJU4_.mjs");
	const extraBlock = data.extraDetails?.length ? `Additional true details provided by the candidate:\n${data.extraDetails.map((d) => `- ${d.field}: ${d.text}`).join("\n")}` : null;
	const raw = await runStructuredJson({
		name: "resume_rewrite",
		instructions: "You are MargAi, an expert resume writer. Rewrite the resume cleanly in ATS-friendly plain text using only truthful facts from the original resume and any additional details provided. Never invent fake employers, degrees, or metrics. Return an updated score (0–100), 4–6 concise topFixes, and the full rewrittenResume.",
		prompt: [
			data.experienceLevel ? `Experience level: ${data.experienceLevel}` : null,
			data.targetJob ? `Target job: ${data.targetJob}` : null,
			extraBlock,
			"Original resume:",
			data.resumeText
		].filter(Boolean).join("\n\n"),
		jsonSchema: improveJsonSchema,
		validator: improveResultSchema
	});
	const result = {
		...raw,
		score: clampScore(raw.score),
		words: countWords(raw.rewrittenResume)
	};
	await saveImprovedResume(user.id, result.rewrittenResume);
	return result;
});
var careerInput = object({
	field: _enum(CAREER_FIELDS),
	level: _enum(EXPERIENCE_LEVELS),
	skills: array(string().max(40)).max(15),
	goal: string().max(300).nullable().optional()
});
var careerResultSchema = object({
	summary: string(),
	strengths: array(string()),
	roles: array(object({
		title: string(),
		why: string()
	})),
	focus: array(string()),
	nextMoves: array(string()),
	skills: array(string())
});
var careerJsonSchema = {
	type: "object",
	additionalProperties: false,
	required: [
		"summary",
		"strengths",
		"roles",
		"focus",
		"nextMoves",
		"skills"
	],
	properties: {
		summary: { type: "string" },
		strengths: {
			type: "array",
			items: { type: "string" }
		},
		roles: {
			type: "array",
			items: {
				type: "object",
				additionalProperties: false,
				required: ["title", "why"],
				properties: {
					title: { type: "string" },
					why: { type: "string" }
				}
			}
		},
		focus: {
			type: "array",
			items: { type: "string" }
		},
		nextMoves: {
			type: "array",
			items: { type: "string" }
		},
		skills: {
			type: "array",
			items: { type: "string" }
		}
	}
};
var careerGuidance_createServerFn_handler = createServerRpc({
	id: "9f70467713bdac62c596b3da1d35ef8d6fb0560dc3cb5822a87aea9176f1e8fd",
	name: "careerGuidance",
	filename: "src/lib/coach.functions.ts"
}, (opts) => careerGuidance.__executeServer(opts));
var careerGuidance = createServerFn({ method: "POST" }).inputValidator(careerInput).handler(careerGuidance_createServerFn_handler, async ({ data }) => {
	const user = await requireVerifiedUser();
	const { runStructuredJson } = await import("./gateway.server-DKZkJU4_.mjs");
	const result = await runStructuredJson({
		name: "career_guidance_plan",
		instructions: "You are MargAi, a clear, encouraging career coach. Create a concise, practical career plan tailored to the user's field, level, skills, and goal. Keep every point short and actionable.",
		prompt: [
			`Field: ${data.field}`,
			`Experience level: ${data.level}`,
			data.skills.length ? `Current skills: ${data.skills.join(", ")}` : "Current skills: none listed",
			data.goal ? `Goal: ${data.goal}` : null
		].filter(Boolean).join("\n"),
		jsonSchema: careerJsonSchema,
		validator: careerResultSchema
	});
	await saveCareerGuidance(user.id, result);
	return result;
});
var resumeCareerInput = object({ resumeText: string().min(40).max(MAX_RESUME_CHARS) });
var resumeCareerResultSchema = object({
	currentSkillLevel: string(),
	summary: string(),
	roadmap: object({
		careerPaths: array(object({
			title: string(),
			why: string()
		})),
		relevantRoles: array(object({
			title: string(),
			why: string()
		})),
		skillsToImprove: array(string()),
		technologiesToLearn: array(string()),
		learningSteps: array(object({
			step: string(),
			title: string(),
			details: string()
		})),
		certifications: array(string()),
		projects: array(string())
	}),
	companyMatches: array(companyMatchSchema),
	recommendations: object({
		bestCareerPath: string(),
		entryLevelJobsAndInternships: array(string()),
		skillsToLearnNext: array(string()),
		projectsToBuild: array(string()),
		shortTermGoals: array(string()),
		longTermGoals: array(string())
	})
});
var resumeCareerJsonSchema = {
	type: "object",
	additionalProperties: false,
	required: [
		"currentSkillLevel",
		"summary",
		"roadmap",
		"companyMatches",
		"recommendations"
	],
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
				"projects"
			],
			properties: {
				careerPaths: {
					type: "array",
					items: {
						type: "object",
						additionalProperties: false,
						required: ["title", "why"],
						properties: {
							title: { type: "string" },
							why: { type: "string" }
						}
					}
				},
				relevantRoles: {
					type: "array",
					items: {
						type: "object",
						additionalProperties: false,
						required: ["title", "why"],
						properties: {
							title: { type: "string" },
							why: { type: "string" }
						}
					}
				},
				skillsToImprove: {
					type: "array",
					items: { type: "string" }
				},
				technologiesToLearn: {
					type: "array",
					items: { type: "string" }
				},
				learningSteps: {
					type: "array",
					items: {
						type: "object",
						additionalProperties: false,
						required: [
							"step",
							"title",
							"details"
						],
						properties: {
							step: { type: "string" },
							title: { type: "string" },
							details: { type: "string" }
						}
					}
				},
				certifications: {
					type: "array",
					items: { type: "string" }
				},
				projects: {
					type: "array",
					items: { type: "string" }
				}
			}
		},
		companyMatches: {
			type: "array",
			items: companyMatchJsonSchema
		},
		recommendations: {
			type: "object",
			additionalProperties: false,
			required: [
				"bestCareerPath",
				"entryLevelJobsAndInternships",
				"skillsToLearnNext",
				"projectsToBuild",
				"shortTermGoals",
				"longTermGoals"
			],
			properties: {
				bestCareerPath: { type: "string" },
				entryLevelJobsAndInternships: {
					type: "array",
					items: { type: "string" }
				},
				skillsToLearnNext: {
					type: "array",
					items: { type: "string" }
				},
				projectsToBuild: {
					type: "array",
					items: { type: "string" }
				},
				shortTermGoals: {
					type: "array",
					items: { type: "string" }
				},
				longTermGoals: {
					type: "array",
					items: { type: "string" }
				}
			}
		}
	}
};
var careerGuidanceFromResume_createServerFn_handler = createServerRpc({
	id: "9d5e6ebbdfe0bc0caa1e3e67c70271811e768557a7d4c7bb4016fdf12dad0b53",
	name: "careerGuidanceFromResume",
	filename: "src/lib/coach.functions.ts"
}, (opts) => careerGuidanceFromResume.__executeServer(opts));
var careerGuidanceFromResume = createServerFn({ method: "POST" }).inputValidator(resumeCareerInput).handler(careerGuidanceFromResume_createServerFn_handler, async ({ data }) => {
	const user = await requireVerifiedUser();
	const { runStructuredJson } = await import("./gateway.server-DKZkJU4_.mjs");
	const raw = await runStructuredJson({
		name: "resume_career_guidance",
		instructions: [
			"You are MargAi, a practical AI career advisor.",
			"Analyze the candidate's uploaded resume (skills, education, projects, experience, certifications).",
			"Provide: (1) currentSkillLevel and a short 1-2 sentence summary, (2) a personalized career roadmap with suitable careerPaths, relevantRoles, skillsToImprove, technologiesToLearn, 4-5 clear step-by-step learningSteps, certifications, and projects, (3) at least 5 real, relevant companyMatches sorted highest matchPercentage first (realistic estimates 45-96) with domain, suitableRoles, a short reason, and missingSkills, and (4) personalized recommendations including bestCareerPath, entryLevelJobsAndInternships, skillsToLearnNext, projectsToBuild, shortTermGoals, and longTermGoals.",
			"Keep all points concise, clear, and actionable."
		].join(" "),
		prompt: `Resume text:\n${data.resumeText}`,
		jsonSchema: resumeCareerJsonSchema,
		validator: resumeCareerResultSchema
	});
	const result = {
		...raw,
		companyMatches: raw.companyMatches.map((c) => ({
			...c,
			matchPercentage: clampScore(c.matchPercentage)
		})).sort((a, b) => b.matchPercentage - a.matchPercentage)
	};
	await saveCareerGuidance(user.id, result);
	return result;
});
//#endregion
export { analyzeResume_createServerFn_handler, careerGuidanceFromResume_createServerFn_handler, careerGuidance_createServerFn_handler, extractResumeText_createServerFn_handler, improveResume_createServerFn_handler };
