import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./button-CmYvVBR5.mjs";
import { a as RotateCcw, c as LoaderCircle, i as Sparkles, o as Plus, t as X } from "../_libs/lucide-react.mjs";
import { i as Panel, r as PageHead, t as BulletList } from "./coach-ui-CfmTk3QG.mjs";
import { i as EXPERIENCE_LEVELS, s as addSkills, t as CAREER_FIELDS } from "./coach.shared-CQxr7UtL.mjs";
import { a as careerGuidanceFromResume, i as careerGuidance, n as ResumeInput, s as readResumeFile, t as CompanyMatches } from "./resume-input-C9pU55_-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/career-g-2jNVad.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CareerPage() {
	const [field, setField] = (0, import_react.useState)("Technology");
	const [level, setLevel] = (0, import_react.useState)("Student or fresher");
	const [goal, setGoal] = (0, import_react.useState)("");
	const [skills, setSkills] = (0, import_react.useState)([]);
	const [skillDraft, setSkillDraft] = (0, import_react.useState)("");
	const [planSkills, setPlanSkills] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [plan, setPlan] = (0, import_react.useState)(null);
	const [planFor, setPlanFor] = (0, import_react.useState)("");
	const [rSource, setRSource] = (0, import_react.useState)({
		mode: "upload",
		file: null
	});
	const [rBusy, setRBusy] = (0, import_react.useState)(null);
	const [rPlan, setRPlan] = (0, import_react.useState)(null);
	const commitSkill = () => {
		if (!skillDraft.trim()) return;
		if (skills.length >= 15) {
			toast.error(`You can add up to 15 skills.`);
			return;
		}
		setSkills((s) => addSkills(s, skillDraft));
		setSkillDraft("");
	};
	const onSkillKey = (e) => {
		if (e.key === "Enter" || e.key === ",") {
			e.preventDefault();
			commitSkill();
		} else if (e.key === "Backspace" && !skillDraft && skills.length) setSkills((s) => s.slice(0, -1));
	};
	const submit = async (e) => {
		e.preventDefault();
		setBusy(true);
		try {
			const allSkills = addSkills(skills, skillDraft);
			setSkills(allSkills);
			setSkillDraft("");
			const result = await careerGuidance({ data: {
				field,
				level,
				skills: allSkills,
				goal: goal.trim() || null
			} });
			setPlan(result);
			setPlanFor(field);
			setPlanSkills(allSkills);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
		} finally {
			setBusy(false);
		}
	};
	const submitResumeCareer = async () => {
		try {
			setRBusy("Reading your resume...");
			let text = "";
			if (rSource.mode === "paste") text = rSource.text.trim();
			else {
				if (!rSource.file) {
					toast.error("Please choose a PDF or DOCX resume to upload, or switch to the text option.");
					return;
				}
				text = await readResumeFile(rSource.file);
			}
			if (text.length < 40) {
				toast.error("Could not find enough resume text. Try a clearer file or paste the text.");
				return;
			}
			setRBusy("Building your personalized career roadmap & company matches...");
			const result = await careerGuidanceFromResume({ data: { resumeText: text } });
			setRPlan(result);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
		} finally {
			setRBusy(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			title: "Career Guidance",
			children: "Plan your next move with guidance matched to your field and level."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-[70px]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mb-1.5 text-2xl font-bold",
							children: "Upload Resume for Personalized Career Guidance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-5 text-muted-foreground",
							children: "Upload your resume (PDF/DOCX) or paste it to get a personalized career roadmap, matching companies, and tailored recommendations."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResumeInput, {
							value: rSource,
							onChange: setRSource,
							uploadLabel: "Upload Resume (PDF/DOCX)",
							pasteLabel: "Paste Resume Text"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "hero",
								size: "pill",
								onClick: submitResumeCareer,
								disabled: !!rBusy,
								children: rBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
									" ",
									rBusy
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " Analyze Resume for Career Guidance"] })
							}), rPlan && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "heroOutline",
								size: "pill",
								onClick: () => {
									setRPlan(null);
									setRSource({
										mode: "upload",
										file: null
									});
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " Upload another resume"]
							})]
						}),
						rPlan && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: rBusy ? "mt-8 border-t border-border pt-6 opacity-50 transition-opacity" : "mt-8 border-t border-border pt-6 transition-opacity",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-6 rounded-2xl border border-border bg-soft p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wide text-primary",
											children: "Current Skill Level"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "mt-1 text-xl font-bold",
											children: rPlan.currentSkillLevel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-muted-foreground",
											children: rPlan.summary
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mb-4 text-xl font-bold",
									children: "Personalized Career Roadmap"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-5 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: "mb-3 font-bold",
											children: "🧭 Suitable career paths"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-3",
											children: rPlan.roadmap.careerPaths.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: p.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: p.why
											})] }, p.title))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: "mb-3 font-bold",
											children: "🎯 Most relevant job roles"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-3",
											children: rPlan.roadmap.relevantRoles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: r.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: r.why
											})] }, r.title))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 grid gap-5 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: "mb-2 font-bold",
											children: "🔧 Skills to improve"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.roadmap.skillsToImprove })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: "mb-2 font-bold",
											children: "💻 Technologies & languages to learn"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-2",
											children: rPlan.roadmap.technologiesToLearn.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium",
												children: t
											}, t))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
									className: "mt-5 mb-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
										className: "mb-3 font-bold",
										children: "🗺️ Step-by-step learning roadmap"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
										className: "space-y-3",
										children: rPlan.roadmap.learningSteps.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "rounded-xl border border-border bg-surface p-3.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold uppercase tracking-wide text-primary",
													children: s.step
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold",
													children: s.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-muted-foreground",
													children: s.details
												})
											]
										}, idx))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 grid gap-5 md:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: "mb-2 font-bold",
											children: "📜 Recommended certifications"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.roadmap.certifications })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: "mb-2 font-bold",
											children: "🛠️ Recommended projects"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.roadmap.projects })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyMatches, {
									matches: rPlan.companyMatches,
									title: "Career-Based Company Matches",
									subtitle: "Companies that match your current profile and career direction."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mt-8 mb-4 text-xl font-bold",
									children: "Personalized Career Recommendations"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-5 rounded-2xl border border-border bg-soft p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold uppercase tracking-wide text-primary",
										children: "Best Career Path"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-medium",
										children: rPlan.recommendations.bestCareerPath
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-5 md:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
											className: "mb-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
												className: "mb-2 font-bold",
												children: "🎓 Suitable entry-level jobs & internships"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.recommendations.entryLevelJobsAndInternships })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
											className: "mb-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
												className: "mb-2 font-bold",
												children: "⚡ Skills to learn next"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.recommendations.skillsToLearnNext })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
											className: "mb-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
												className: "mb-2 font-bold",
												children: "🚀 Projects to build"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.recommendations.projectsToBuild })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
											className: "mb-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
													className: "mb-2 font-bold",
													children: "📅 Short-term & long-term goals"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
													children: "Short-term"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.recommendations.shortTermGoals }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-3 mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
													children: "Long-term"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: rPlan.recommendations.longTermGoals })
											]
										})
									]
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-1.5 text-2xl font-bold",
						children: "Get your personalised plan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "gfield",
									className: "field-label",
									children: "Your field"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "gfield",
									className: "field",
									value: field,
									onChange: (e) => setField(e.target.value),
									children: CAREER_FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: f }, f))
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "glevel",
									className: "field-label",
									children: "Your level"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "glevel",
									className: "field",
									value: level,
									onChange: (e) => setLevel(e.target.value),
									children: EXPERIENCE_LEVELS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: l }, l))
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "gskills",
								className: "field-label",
								children: [
									"Your key skills",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-normal text-muted-foreground",
										children: "(press Enter after each skill)"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field flex min-h-[52px] flex-wrap items-center gap-2 focus-within:border-primary",
								children: [
									skills.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "skill-tag",
										children: [s, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Remove ${s}`,
											onClick: () => setSkills((list) => list.filter((x) => x !== s)),
											className: "rounded-full p-0.5 hover:bg-primary/15",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
										})]
									}, s)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "gskills",
										className: "min-w-[160px] flex-1 bg-transparent outline-none",
										maxLength: 120,
										value: skillDraft,
										onChange: (e) => setSkillDraft(e.target.value),
										onKeyDown: onSkillKey,
										onBlur: commitSkill,
										placeholder: skills.length ? "Add another skill" : "e.g. Excel, Python, Communication"
									}),
									skillDraft.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "chip",
										size: "sm",
										onClick: commitSkill,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Add"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "ggoal",
								className: "field-label",
								children: ["Your goal ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-normal text-muted-foreground",
									children: "(optional)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "ggoal",
								className: "field",
								maxLength: 300,
								value: goal,
								onChange: (e) => setGoal(e.target.value),
								placeholder: "e.g. Move from support into product management within a year"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									variant: "hero",
									size: "pill",
									disabled: busy,
									children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), " Building your plan..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " Show my guidance"] })
								})
							})
						]
					})] }),
					plan && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: busy ? "opacity-50 transition-opacity" : "transition-opacity",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-6 rounded-2xl border border-border bg-soft p-5 text-lg",
								children: plan.summary
							}),
							plan.strengths.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mb-2 text-[19px] font-bold",
									children: "💪 How your skills help you"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 flex flex-wrap gap-2",
									children: planSkills.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "skill-tag",
										children: s
									}, s))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: plan.strengths })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 lg:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "mb-3 text-[19px] font-bold",
											children: ["🎯 Roles to explore in ", planFor]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-3",
											children: plan.roles.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: r.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: r.why
											})] }, r.title))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "mb-3 text-[19px] font-bold",
											children: "📌 Your focus right now"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: plan.focus })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
										className: "mb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "mb-3 text-[19px] font-bold",
											children: "🚀 Next moves"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: plan.nextMoves })]
									})
								]
							}),
							plan.skills.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "mb-3 text-[19px] font-bold",
									children: ["🧠 ", planSkills.length ? "New skills worth learning" : "Skills worth learning"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: plan.skills.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full border border-border bg-surface px-3.5 py-1.5 font-medium",
										children: s
									}, s))
								})]
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { CareerPage as component };
