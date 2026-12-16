import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as cn } from "./button-CmYvVBR5.mjs";
import { g as Check, r as TriangleAlert, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/coach-ui-CfmTk3QG.js
var import_jsx_runtime = require_jsx_runtime();
function PageHead({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-hero border-b border-border pt-14 pb-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-[clamp(32px,4.4vw,52px)] leading-tight font-extrabold tracking-tight",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2.5 max-w-[720px] text-[19px] text-muted-foreground",
				children
			})]
		})
	});
}
function Panel({ className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("mb-6 rounded-[20px] border border-border bg-card p-6 shadow-card md:p-8", className),
		children
	});
}
function ScoreRing({ score }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "score-ring",
		style: { "--p": score },
		role: "img",
		"aria-label": `Score ${score} out of 100`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-[84px] place-items-center rounded-full bg-card",
			children: score
		})
	});
}
var ICON = {
	ok: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
		className: "size-5 text-success",
		"aria-label": "Good"
	}),
	warn: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
		className: "size-5 text-warning",
		"aria-label": "Could improve"
	}),
	bad: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
		className: "size-5 text-destructive",
		"aria-label": "Missing"
	})
};
function Checklist({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2",
		children: items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-3 rounded-xl border border-border bg-surface px-3.5 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 shrink-0",
				children: ICON[item.status]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.message })]
		}, i))
	});
}
function BulletList({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "list-disc space-y-1.5 pl-5",
		children: items.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t }, i))
	});
}
function Stepper({ step, total }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-5 flex gap-2",
		"aria-label": `Step ${step + 1} of ${total}`,
		children: Array.from({ length: total }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-primary" : "bg-border") }, i))
	});
}
//#endregion
export { ScoreRing as a, Panel as i, Checklist as n, Stepper as o, PageHead as r, BulletList as t };
