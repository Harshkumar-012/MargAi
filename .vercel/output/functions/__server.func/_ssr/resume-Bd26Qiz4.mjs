import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as cn, t as Button } from "./button-CmYvVBR5.mjs";
import { a as RotateCcw, c as LoaderCircle, f as FileText, g as Check, h as CircleAlert, i as Sparkles, l as Lightbulb, m as Copy, n as Wrench, o as Plus, p as Download, r as TriangleAlert, t as X } from "../_libs/lucide-react.mjs";
import { a as ScoreRing, i as Panel, n as Checklist, o as Stepper, r as PageHead, t as BulletList } from "./coach-ui-CfmTk3QG.mjs";
import { a as MAX_DETAIL_CHARS, d as roleQuestion, f as scoreLabel, i as EXPERIENCE_LEVELS, l as collectDetails, n as DETAIL_FIELDS, r as DETAIL_KEYS } from "./coach.shared-CQxr7UtL.mjs";
import { n as ResumeInput, o as improveResume, r as analyzeResume, s as readResumeFile, t as CompanyMatches } from "./resume-input-C9pU55_-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resume-Bd26Qiz4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Group({ icon, title, items, tone }) {
	if (!items.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border bg-surface p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
			className: cn("mb-3 flex items-center gap-2 font-bold", tone),
			children: [
				icon,
				" ",
				title,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-sm font-semibold text-muted-foreground",
					children: [
						"(",
						items.length,
						")"
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "list-disc space-y-1.5 pl-5 text-sm",
			children: items.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t }, i))
		})]
	});
}
/** Everything the AI found in the resume, grouped as concise one-line points. */
function ReviewFindings({ review }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 md:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }),
				title: "Mistakes",
				items: review.mistakes,
				tone: "text-destructive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-5" }),
				title: "Improvements",
				items: review.improvements,
				tone: "text-primary"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "size-5" }),
				title: "Suggestions",
				items: review.suggestions,
				tone: "text-primary"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-5" }),
				title: "Missing skills",
				items: review.missingSkills,
				tone: "text-warning"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-5" }),
				title: "Missing information",
				items: review.missing,
				tone: "text-destructive"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" }),
				title: "Weak sections",
				items: review.weak,
				tone: "text-warning"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" }),
				title: "What's already good",
				items: review.good,
				tone: "text-success"
			})
		]
	});
}
/** One box per missing section; the user fills only what applies, then generates the new resume. */
function MissingDetailsForm({ missingDetails, busy, onSubmit }) {
	const questions = new Map(missingDetails.map((d) => [d.field, d.question]));
	const [shown, setShown] = (0, import_react.useState)(missingDetails.map((d) => d.field));
	const [values, setValues] = (0, import_react.useState)({});
	const others = DETAIL_KEYS.filter((k) => !shown.includes(k));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			onSubmit(collectDetails(values, shown));
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "text-[19px] font-bold",
				children: "Add your missing details"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 text-muted-foreground",
				children: missingDetails.length ? "We found these gaps in your resume. Fill in only the ones that apply to you and leave the rest empty — we'll add what you write to your new resume." : "We didn't find any missing sections. You can still add extra details below, or generate your resume now."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: DETAIL_KEYS.filter((k) => shown.includes(k)).map((key) => {
					const id = `detail-${key}`;
					const value = values[key] ?? "";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: id,
								className: "field-label",
								children: [DETAIL_FIELDS[key].label, questions.has(key) ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 text-sm font-normal text-muted-foreground",
									children: "(optional extra)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
								className: "text-muted-foreground",
								children: [
									value.length,
									"/",
									MAX_DETAIL_CHARS
								]
							})]
						}),
						questions.get(key) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1.5 text-sm text-muted-foreground",
							children: questions.get(key)
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id,
							className: "field min-h-[96px] resize-y",
							maxLength: MAX_DETAIL_CHARS,
							placeholder: DETAIL_FIELDS[key].placeholder,
							value,
							onChange: (e) => setValues((v) => ({
								...v,
								[key]: e.target.value
							}))
						})
					] }, key);
				})
			}),
			others.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm font-semibold text-muted-foreground",
					children: "Want to add something else?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: others.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "chip",
						onClick: () => setShown((s) => [...s, key]),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}),
							" ",
							DETAIL_FIELDS[key].label
						]
					}, key))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "hero",
					size: "pill",
					disabled: !!busy,
					children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
						" ",
						busy
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " Submit Details & Generate Resume"] })
				})
			})
		]
	});
}
function errorMessage(e) {
	return e instanceof Error && e.message ? e.message : "Something went wrong. Please try again.";
}
async function resolveText(src) {
	if (src.mode === "paste") return src.text.trim();
	if (!src.file) {
		toast.error("Please choose a file to upload, or switch to the text option.");
		return null;
	}
	return readResumeFile(src.file);
}
function Spinner({ busy, children }) {
	return busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function ResumePage() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [exp, setExp] = (0, import_react.useState)("");
	const [prev, setPrev] = (0, import_react.useState)("");
	const [cSource, setCSource] = (0, import_react.useState)({
		mode: "upload",
		file: null
	});
	const [cBusy, setCBusy] = (0, import_react.useState)(null);
	const [analysis, setAnalysis] = (0, import_react.useState)(null);
	const [checklistText, setChecklistText] = (0, import_react.useState)("");
	const rq = roleQuestion(exp);
	const [aSource, setASource] = (0, import_react.useState)({
		mode: "upload",
		file: null
	});
	const [job, setJob] = (0, import_react.useState)("");
	const [aBusy, setABusy] = (0, import_react.useState)(null);
	const [aAnalysis, setAAnalysis] = (0, import_react.useState)(null);
	const [aText, setAText] = (0, import_react.useState)("");
	const [improved, setImproved] = (0, import_react.useState)(null);
	const resultRef = (0, import_react.useRef)(null);
	const submitChecklist = async () => {
		try {
			setCBusy("Reading your resume...");
			const text = await resolveText(cSource);
			if (text === null) return;
			if (text.length < 40) {
				toast.error("Could not find enough resume text. Try a clearer file or use the text option.");
				return;
			}
			setCBusy("Analyzing resume & matching companies...");
			const result = await analyzeResume({ data: {
				resumeText: text,
				experienceLevel: exp,
				previousRole: prev.trim()
			} });
			setChecklistText(text);
			setAnalysis(result);
			setStep(3);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setCBusy(null);
		}
	};
	const runImprove = async (text, target, level, extraDetails = []) => {
		if (text.length < 40) {
			toast.error("Could not find enough resume text. Try a clearer file or use the text option.");
			return;
		}
		setABusy("Rewriting your resume...");
		resultRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
		try {
			const result = await improveResume({ data: {
				resumeText: text,
				targetJob: target,
				experienceLevel: level,
				extraDetails
			} });
			setImproved({
				...result,
				target
			});
			requestAnimationFrame(() => resultRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			}));
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setABusy(null);
		}
	};
	const submitImprove = async () => {
		try {
			setABusy("Reading your resume...");
			const text = await resolveText(aSource);
			if (text === null) return;
			if (text.length < 40) {
				toast.error("Could not find enough resume text. Try a clearer file or use the text option.");
				return;
			}
			setABusy("Analyzing resume & matching companies...");
			const result = await analyzeResume({ data: {
				resumeText: text,
				experienceLevel: exp || null,
				previousRole: job.trim() || prev.trim() || null
			} });
			setAText(text);
			setAAnalysis(result);
		} catch (e) {
			toast.error(errorMessage(e));
		} finally {
			setABusy(null);
		}
	};
	const need = () => {
		if (!improved) toast.error("Improve your resume first.");
		return improved?.rewrittenResume ?? null;
	};
	const copy = async () => {
		const text = need();
		if (!text) return;
		try {
			await navigator.clipboard.writeText(text);
			toast.success("Copied to clipboard.");
		} catch {
			toast.error("Copy failed. Select the text and copy manually.");
		}
	};
	const downloadTxt = () => {
		const text = need();
		if (!text) return;
		const a = document.createElement("a");
		a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
		a.download = "improved-resume.txt";
		a.click();
		URL.revokeObjectURL(a.href);
	};
	const downloadPdf = () => {
		const text = need();
		if (!text) return;
		const w = window.open("", "_blank");
		if (!w) {
			toast.error("Please allow pop-ups to download the PDF.");
			return;
		}
		w.document.write("<title>Improved Resume</title><pre style=\"font-family:Georgia,serif;font-size:14px;white-space:pre-wrap;padding:30px;line-height:1.5\"></pre>");
		const pre = w.document.querySelector("pre");
		if (pre) pre.textContent = text;
		w.document.close();
		w.focus();
		setTimeout(() => w.print(), 300);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			title: "Resume Help",
			children: "Find every mistake and gap in your resume, see your best company matches, fill in what's missing, then get a rewritten version you can download."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-[70px]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mb-1.5 text-2xl font-bold",
							children: "Get your resume review"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-5 text-muted-foreground",
							children: "Tell us about your experience and upload your resume to get concise feedback and company matches."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stepper, {
							step,
							total: 4
						}),
						step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								if (!exp) {
									toast.error("Please select your experience level.");
									return;
								}
								setStep(1);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "exp",
									className: "field-label",
									children: "Experience level"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "exp",
									className: "field",
									value: exp,
									onChange: (e) => setExp(e.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Select experience level"
									}), EXPERIENCE_LEVELS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: l }, l))]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5 flex gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										variant: "hero",
										size: "pill",
										children: "Continue"
									})
								})
							]
						}),
						step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								if (!prev.trim()) {
									toast.error(rq.missing);
									return;
								}
								setStep(2);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-[19px] font-bold",
									children: rq.heading
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "prev",
									className: "field-label",
									children: rq.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "prev",
									className: "field",
									maxLength: 120,
									value: prev,
									onChange: (e) => setPrev(e.target.value),
									placeholder: rq.placeholder
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 flex gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "heroOutline",
										size: "pill",
										onClick: () => setStep(0),
										children: "Back"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										variant: "hero",
										size: "pill",
										children: "Continue"
									})]
								})
							]
						}),
						step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-[19px] font-bold",
								children: "Upload your resume"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-4 text-muted-foreground",
								children: "Upload your resume or paste your resume text below."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResumeInput, {
								value: cSource,
								onChange: setCSource
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "heroOutline",
									size: "pill",
									onClick: () => setStep(1),
									disabled: !!cBusy,
									children: "Back"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "hero",
									size: "pill",
									onClick: submitChecklist,
									disabled: !!cBusy,
									children: cBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
										" ",
										cBusy
									] }) : "Submit Resume"
								})]
							})
						] }),
						step === 3 && analysis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "mb-4 text-[19px] font-bold",
								children: "Your Resume Review"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-5 flex items-center gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, { score: analysis.score }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									className: "text-lg",
									children: scoreLabel(analysis.score)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground",
									children: [
										exp,
										" · ",
										rq.short,
										": ",
										prev,
										" · ",
										analysis.words,
										" words"
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "mb-3 text-[19px] font-bold",
								children: "What we found in your resume"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewFindings, { review: analysis.review }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyMatches, { matches: analysis.companyMatches }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "mt-6 text-[19px] font-bold",
								children: "Resume help for you"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-3 text-muted-foreground",
								children: [
									"Based on your answers: ",
									exp,
									" · ",
									prev
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
									className: "mb-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mb-2 font-bold",
										children: "🎯 For your experience level"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: analysis.levelTips })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
									className: "mb-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "mb-2 font-bold",
										children: ["💼 For your ", rq.short.toLowerCase()]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulletList, { items: [...analysis.roleTips, ...analysis.keywords.length ? [`Keywords to include if true: ${analysis.keywords.join(", ")}.`] : []] })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 border-t border-border pt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissingDetailsForm, {
									missingDetails: analysis.missingDetails,
									busy: aBusy,
									onSubmit: (details) => runImprove(checklistText, prev.trim() || null, exp || null, details)
								}, checklistText)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "heroOutline",
									size: "pill",
									onClick: () => {
										setStep(2);
										setAnalysis(null);
										setCSource({
											mode: "upload",
											file: null
										});
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " Analyze another resume"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "heroOutline",
									size: "pill",
									onClick: () => {
										setStep(0);
										setAnalysis(null);
									},
									children: "Start over"
								})]
							})
						] })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mb-1.5 text-2xl font-bold",
							children: "Improve your resume with AI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-5 text-muted-foreground",
							children: "Upload your resume or paste the text and add the job you want. We'll show concise feedback, best company matches, ask for any missing details, then write an improved version you can download."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResumeInput, {
							value: aSource,
							onChange: setASource,
							uploadLabel: "Upload your resume",
							pasteLabel: "Resume text"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "job",
							className: "field-label",
							children: "Target job title"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "job",
							className: "field",
							maxLength: 120,
							value: job,
							onChange: (e) => setJob(e.target.value),
							placeholder: "e.g. Marketing Manager"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "hero",
								size: "pill",
								onClick: submitImprove,
								disabled: !!aBusy,
								children: aBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
									" ",
									aBusy
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " Review my resume"] })
							}), aAnalysis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "heroOutline",
								size: "pill",
								onClick: () => {
									setAAnalysis(null);
									setAText("");
									setASource({
										mode: "upload",
										file: null
									});
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " Analyze another resume"]
							})]
						}),
						aAnalysis && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 border-t border-border pt-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-5 flex items-center gap-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, { score: aAnalysis.score }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "text-lg",
										children: scoreLabel(aAnalysis.score)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground",
										children: [aAnalysis.words, " words"]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "mb-3 text-[19px] font-bold",
									children: "What we found in your resume"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewFindings, { review: aAnalysis.review }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyMatches, { matches: aAnalysis.companyMatches }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6 border-t border-border pt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissingDetailsForm, {
										missingDetails: aAnalysis.missingDetails,
										busy: aBusy,
										onSubmit: (details) => runImprove(aText, job.trim() || prev.trim() || null, exp || null, details)
									}, aText)
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: resultRef,
						className: "scroll-mt-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mb-3.5 text-2xl font-bold",
								children: "Your improved resume"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "no-print mb-4 flex flex-wrap gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "heroOutline",
										size: "pill",
										onClick: copy,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), " Copy"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "heroOutline",
										size: "pill",
										onClick: downloadPdf,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Download PDF"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "heroOutline",
										size: "pill",
										onClick: downloadTxt,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), " Download TXT"]
									})
								]
							}),
							aBusy && !improved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-2 text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {
										busy: true,
										children: null
									}),
									" ",
									aBusy
								]
							}) : improved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: aBusy ? "opacity-50 transition-opacity" : "transition-opacity",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-5 flex items-center gap-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, { score: improved.score }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
											className: "text-lg",
											children: [
												"Resume score: ",
												improved.score,
												"/100"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-muted-foreground",
											children: [
												improved.words,
												" words",
												improved.target ? ` · Target: ${improved.target}` : ""
											]
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mb-2 font-bold",
										children: "Top fixes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checklist, { items: improved.topFixes.length ? improved.topFixes : [{
										status: "ok",
										message: "No major issues found. Nice work!"
									}] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mt-5 mb-2 font-bold",
										children: "Rewritten resume"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
										className: "resume-out",
										children: improved.rewrittenResume
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "Your score, feedback and rewritten resume will appear here."
							})
						] })
					})
				]
			})
		})]
	});
}
//#endregion
export { ResumePage as component };
