import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as cn, t as Button } from "./button-CmYvVBR5.mjs";
import { _ as Building2, d as FileUp, u as Info } from "../_libs/lucide-react.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { a as MAX_DETAIL_CHARS, i as EXPERIENCE_LEVELS, o as MAX_RESUME_CHARS, r as DETAIL_KEYS, t as CAREER_FIELDS } from "./coach.shared-CQxr7UtL.mjs";
import { t as createSsrRpc } from "./createSsrRpc-axBM_qRq.mjs";
import { a as string, i as object, n as array, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resume-input-C9pU55_-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CompanyLogo({ name, domain }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	const cleanDomain = domain.replace(/^https?:\/\//, "").replace(/\/.*$/, "").trim();
	const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");
	if (!cleanDomain || failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-soft text-sm font-bold text-primary",
		children: initials || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-5" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface p-1.5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(cleanDomain)}&sz=64`,
			alt: `${name} logo`,
			className: "size-7 object-contain",
			onError: () => setFailed(true)
		})
	});
}
function matchTone(pct) {
	if (pct >= 80) return "text-success";
	if (pct >= 65) return "text-primary";
	return "text-warning";
}
function barTone(pct) {
	if (pct >= 80) return "bg-success";
	if (pct >= 65) return "bg-primary";
	return "bg-warning";
}
function CompanyMatches({ matches, title = "Best Company Matches", subtitle = "Companies where your current skills and qualifications align best." }) {
	if (!matches.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-[19px] font-bold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: subtitle
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: matches.map((company) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between rounded-2xl border border-border bg-surface p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyLogo, {
									name: company.name,
									domain: company.domain
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
									className: "text-base font-bold leading-tight",
									children: company.name
								}), company.domain ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: company.domain
								}) : null] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: cn("text-lg font-extrabold tabular-nums", matchTone(company.matchPercentage)),
								children: [company.matchPercentage, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 h-2 w-full overflow-hidden rounded-full bg-soft",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cn("h-full rounded-full transition-all", barTone(company.matchPercentage)),
								style: { width: `${Math.max(5, Math.min(100, company.matchPercentage))}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-foreground",
							children: company.reason
						}),
						company.suitableRoles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
								children: "Suitable roles"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: company.suitableRoles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-border bg-soft px-2.5 py-0.5 text-xs font-medium",
									children: role
								}, role))
							})]
						})
					] }), company.missingSkills.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 border-t border-border pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: "Skills to improve match"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: company.missingSkills.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-muted-foreground",
								children: ["+ ", skill]
							}, skill))
						})]
					})]
				}, company.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 flex items-start gap-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
					className: "mt-0.5 size-3.5 shrink-0",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Match percentages are AI-generated estimates based on your skills, qualifications, experience, and typical role requirements — not actual hiring probabilities or guaranteed selection chances." })]
			})
		]
	});
}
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
var extractResumeText = createServerFn({ method: "POST" }).inputValidator(extractInput).handler(createSsrRpc("bd97c3905dc3e537e1ba95477f67aac460b44d7ae419141ccc49e95ef1f1bb51"));
var analyzeInput = object({
	resumeText: string().min(40).max(MAX_RESUME_CHARS),
	experienceLevel: _enum(EXPERIENCE_LEVELS).nullable().optional(),
	previousRole: string().max(120).nullable().optional()
});
var analyzeResume = createServerFn({ method: "POST" }).inputValidator(analyzeInput).handler(createSsrRpc("8c8b6e99a5f80d50b4e159f2ce9ac0d067c55c582bb02b50c17887334ea874ec"));
var improveInput = object({
	resumeText: string().min(40).max(MAX_RESUME_CHARS),
	targetJob: string().max(120).nullable().optional(),
	experienceLevel: _enum(EXPERIENCE_LEVELS).nullable().optional(),
	extraDetails: array(object({
		field: _enum(DETAIL_KEYS),
		text: string().max(MAX_DETAIL_CHARS)
	})).optional()
});
var improveResume = createServerFn({ method: "POST" }).inputValidator(improveInput).handler(createSsrRpc("576384123f18226b823909ab674030c5df3e9439e118c81afa4c60e9dd407ba8"));
var careerInput = object({
	field: _enum(CAREER_FIELDS),
	level: _enum(EXPERIENCE_LEVELS),
	skills: array(string().max(40)).max(15),
	goal: string().max(300).nullable().optional()
});
var careerGuidance = createServerFn({ method: "POST" }).inputValidator(careerInput).handler(createSsrRpc("9f70467713bdac62c596b3da1d35ef8d6fb0560dc3cb5822a87aea9176f1e8fd"));
var resumeCareerInput = object({ resumeText: string().min(40).max(MAX_RESUME_CHARS) });
var careerGuidanceFromResume = createServerFn({ method: "POST" }).inputValidator(resumeCareerInput).handler(createSsrRpc("9d5e6ebbdfe0bc0caa1e3e67c70271811e768557a7d4c7bb4016fdf12dad0b53"));
var ACCEPTED_RESUME_FILES = ".txt,.pdf,.docx,image/png,image/jpeg,image/webp";
function toBase64(buffer) {
	const bytes = new Uint8Array(buffer);
	let binary = "";
	const chunk = 32768;
	for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
	return btoa(binary);
}
/** Reads resume text from an uploaded file. TXT/DOCX are read in the browser; PDF and images are read by the AI. */
async function readResumeFile(file) {
	if (file.size > 6291456) throw new Error("That file is larger than 6 MB. Try a smaller file or paste the text.");
	const name = file.name.toLowerCase();
	if (name.endsWith(".txt") || file.type === "text/plain") return (await file.text()).trim();
	if (name.endsWith(".docx")) {
		const mod = await import("../_libs/mammoth.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
		return (await (mod.default ?? mod).extractRawText({ arrayBuffer: await file.arrayBuffer() })).value.trim();
	}
	let mimeType = null;
	if (name.endsWith(".pdf") || file.type === "application/pdf") mimeType = "application/pdf";
	else if (file.type === "image/png") mimeType = "image/png";
	else if (file.type === "image/jpeg") mimeType = "image/jpeg";
	else if (file.type === "image/webp") mimeType = "image/webp";
	if (!mimeType) throw new Error("Unsupported file type. Please use TXT, PDF, DOCX, PNG or JPG.");
	const { text } = await extractResumeText({ data: {
		fileName: file.name,
		mimeType,
		base64: toBase64(await file.arrayBuffer())
	} });
	return text.trim();
}
function ResumeInput({ value, onChange, uploadLabel = "Upload Resume", pasteLabel = "Paste Resume Text" }) {
	const id = (0, import_react.useId)();
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [lastFile, setLastFile] = (0, import_react.useState)(null);
	const [lastText, setLastText] = (0, import_react.useState)("");
	const setFile = (file) => {
		setLastFile(file);
		onChange({
			mode: "upload",
			file
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3.5 flex flex-wrap gap-2.5",
		role: "tablist",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			role: "tab",
			variant: "chip",
			size: "pill",
			"aria-selected": value.mode === "upload",
			"data-active": value.mode === "upload",
			onClick: () => onChange({
				mode: "upload",
				file: lastFile
			}),
			children: uploadLabel
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			role: "tab",
			variant: "chip",
			size: "pill",
			"aria-selected": value.mode === "paste",
			"data-active": value.mode === "paste",
			onClick: () => onChange({
				mode: "paste",
				text: lastText
			}),
			children: pasteLabel
		})]
	}), value.mode === "upload" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		htmlFor: id,
		className: "dropzone",
		"data-dragging": dragging,
		onDragOver: (e) => {
			e.preventDefault();
			setDragging(true);
		},
		onDragLeave: () => setDragging(false),
		onDrop: (e) => {
			e.preventDefault();
			setDragging(false);
			const f = e.dataTransfer.files[0];
			if (f) setFile(f);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, {
				className: "mx-auto mb-2 size-8 text-primary",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
				className: "text-primary",
				children: "Click to browse"
			}),
			" or drop your resume here",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: value.file ? `✔ ${value.file.name} selected` : "TXT, PDF, DOCX, PNG or JPG · up to 6 MB" })
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		id,
		type: "file",
		accept: ACCEPTED_RESUME_FILES,
		className: "sr-only",
		onChange: (e) => setFile(e.target.files?.[0] ?? null)
	})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: "field min-h-[180px] resize-y",
		placeholder: "Paste your resume text here...",
		"aria-label": "Resume text",
		value: value.text,
		onChange: (e) => {
			setLastText(e.target.value);
			onChange({
				mode: "paste",
				text: e.target.value
			});
		}
	})] });
}
//#endregion
export { careerGuidanceFromResume as a, careerGuidance as i, ResumeInput as n, improveResume as o, analyzeResume as r, readResumeFile as s, CompanyMatches as t };
