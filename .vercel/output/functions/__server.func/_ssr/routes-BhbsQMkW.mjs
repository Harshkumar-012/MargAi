import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./button-CmYvVBR5.mjs";
import { v as ArrowRight } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BhbsQMkW.js
var import_jsx_runtime = require_jsx_runtime();
var FEATURES = [
	{
		to: "/career",
		icon: "📈",
		title: "Expert career advice",
		text: "Plan your next move with guidance matched to your field and level."
	},
	{
		to: "/resume",
		icon: "📄",
		title: "Resume optimization",
		text: "Fix wording, structure and keywords so recruiters read to the end."
	},
	{
		to: "/about",
		icon: "🏆",
		title: "Achieve your goal",
		text: "Track progress from first draft to signed offer."
	}
];
function DeskIllustration() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative hidden h-[560px] lg:block",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "desk-blob absolute top-10 -right-16 h-[520px] w-[560px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "desk-blob-2 absolute -right-24 -bottom-8 h-[300px] w-[230px] rounded-full" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "desk-laptop absolute -top-2.5 -right-8 h-[190px] w-[300px] rounded-2xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute -top-2.5 right-[300px] w-[120px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "desk-leaves h-[70px] w-[120px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "desk-pot mx-auto -mt-1.5 h-20 w-[84px]" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "desk-paper absolute top-[60px] right-[70px] h-[400px] w-[300px] rounded-md px-6 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "desk-paper-title",
						children: "RESUME"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
						className: "desk-paper-label",
						children: "PROFILE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
						className: "desk-paper-label",
						children: "EXPERIENCE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
						className: "desk-paper-label",
						children: "EDUCATION"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
						className: "desk-paper-label",
						children: "SKILLS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "desk-paper-line" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "desk-pen absolute top-[230px] right-[360px] h-[250px] w-3 rounded-lg" })
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-enter",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-hero overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap grid items-center gap-8 py-12 lg:min-h-[600px] lg:grid-cols-[1.1fr_1fr] lg:py-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "text-[clamp(40px,5.6vw,72px)] leading-[1.08] font-extrabold tracking-[-1.5px]",
							children: [
								"Build a Stronger Resume. ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary",
									children: "Grow"
								}),
								" Your Career."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 mb-8 max-w-[560px] text-[22px] text-muted-foreground",
							children: "Get expert guidance, personalized resume reviews, and career advice to land your dream job."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "hero",
								size: "xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/resume",
									children: ["Start Your Journey ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "heroOutline",
								size: "xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/about",
									children: "Learn More"
								})
							})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeskIllustration, {})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "wrap grid gap-5 py-9 md:grid-cols-3",
					children: FEATURES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: f.to,
						className: "group flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-[54px] shrink-0 place-items-center rounded-2xl border border-border bg-card text-[26px] transition-transform group-hover:-translate-y-0.5",
							children: f.icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-[19px] font-bold",
							children: f.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[15px] text-muted-foreground",
							children: f.text
						})] })]
					}, f.title))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-[70px]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight",
							children: "Improve your resume in two steps"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-9 text-lg text-muted-foreground",
							children: "Simple, fast and clear."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-5 md:grid-cols-2",
							children: [["Upload or paste your resume", "Our AI checks clarity, impact and how well it fits the role you want."], ["Apply the fixes", "See each suggestion, get a rewritten version and download it as PDF or text."]].map(([title, text], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4 rounded-[18px] border border-border bg-card p-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									className: "grid size-[42px] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground",
									children: i + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-lg font-bold",
									children: title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground",
									children: text
								})] })]
							}, title))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "bg-band px-5 py-[70px] text-center text-primary-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-3 text-[clamp(26px,3.4vw,40px)] font-extrabold",
						children: "Your next role starts with a better resume"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mb-7 max-w-[640px] text-lg opacity-90",
						children: "MargAi brings career advice and resume feedback together so you always know what to do next."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "heroInverse",
						size: "xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/resume",
							children: ["Get started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})
					})
				]
			})
		]
	});
}
//#endregion
export { Home as component };
