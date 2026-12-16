import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as Button } from "./button-CmYvVBR5.mjs";
import { v as ArrowRight } from "../_libs/lucide-react.mjs";
import { i as Panel, r as PageHead } from "./coach-ui-CfmTk3QG.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-DMOqaaQi.js
var import_jsx_runtime = require_jsx_runtime();
var CARDS = [
	["📈 Expert career advice", "Plan your next move with guidance matched to your field and level."],
	["📄 Resume optimization", "Fix wording, structure and keywords so recruiters read to the end."],
	["🏆 Achieve your goal", "Track progress from first draft to signed offer."],
	["🔒 Private by design", "No account needed. Your resume is only used to create your feedback and is never stored."]
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-enter",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHead, {
			title: "About MargAi",
			children: "MargAi brings career advice and resume feedback together so you always know what to do next."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-[70px]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-5 md:grid-cols-2 lg:grid-cols-4",
					children: CARDS.map(([title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
						className: "mb-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "mb-1.5 text-[19px] font-bold",
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: text
						})]
					}, title))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "hero",
					size: "xl",
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/resume",
						children: ["Get started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				})]
			})
		})]
	});
}
//#endregion
export { About as component };
