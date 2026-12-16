//#region node_modules/.nitro/vite/services/ssr/assets/coach.shared-CQxr7UtL.js
var EXPERIENCE_LEVELS = [
	"Student or fresher",
	"1–3 years",
	"4–8 years",
	"9+ years"
];
var FRESHER_LEVEL = "Student or fresher";
/** Freshers have no previous job, so the resume flow asks for the job they are aiming for instead. */
function isFresher(level) {
	return level === FRESHER_LEVEL;
}
function roleQuestion(level) {
	return isFresher(level) ? {
		heading: "Target job information",
		label: "Which job role are you targeting?",
		placeholder: "e.g. Software developer, Marketing trainee, Data analyst",
		short: "Target role",
		missing: "Please enter your target job role."
	} : {
		heading: "Previous job information",
		label: "What was your previous job role?",
		placeholder: "e.g. Sales executive, Intern, Software engineer",
		short: "Previous role",
		missing: "Please enter your previous job role."
	};
}
/** Adds typed skills (comma separated allowed) to the list: trimmed, no duplicates, capped. */
function addSkills(current, input) {
	const next = [...current];
	for (const raw of input.split(",")) {
		const skill = raw.trim().replace(/\s+/g, " ").slice(0, 40);
		if (!skill) continue;
		if (next.some((s) => s.toLowerCase() === skill.toLowerCase())) continue;
		if (next.length >= 15) break;
		next.push(skill);
	}
	return next;
}
var CAREER_FIELDS = [
	"Technology",
	"Business & Management",
	"Marketing & Sales",
	"Design & Creative",
	"Finance",
	"Healthcare",
	"Education"
];
var MAX_RESUME_CHARS = 3e4;
/** Headline shown next to a resume score (thresholds from the original site). */
function scoreLabel(score) {
	if (score >= 75) return "Strong resume";
	if (score >= 50) return "Good start, needs work";
	return "Needs major improvements";
}
function clampScore(n) {
	if (!Number.isFinite(n)) return 0;
	return Math.max(0, Math.min(100, Math.round(n)));
}
function countWords(text) {
	return text.trim().split(/\s+/).filter(Boolean).length;
}
var DETAIL_KEYS = [
	"summary",
	"skills",
	"experience",
	"projects",
	"education",
	"certifications",
	"achievements"
];
var DETAIL_FIELDS = {
	summary: {
		label: "Professional summary",
		placeholder: "e.g. Final-year B.Tech student passionate about building web apps, looking for a developer role."
	},
	skills: {
		label: "Skills",
		placeholder: "e.g. Python, SQL, Excel, Communication, Teamwork"
	},
	experience: {
		label: "Work experience",
		placeholder: "e.g. Sales Intern, ABC Pvt Ltd, Jun–Aug 2025 — handled 40+ customer calls a day, closed 12 deals."
	},
	projects: {
		label: "Projects",
		placeholder: "e.g. Expense Tracker app (React, Firebase) — used by 200 students, cut tracking time by half."
	},
	education: {
		label: "Education",
		placeholder: "e.g. B.Com, Delhi University, 2022–2025, 8.1 CGPA"
	},
	certifications: {
		label: "Certifications",
		placeholder: "e.g. Google Data Analytics Certificate (Coursera), 2025"
	},
	achievements: {
		label: "Achievements",
		placeholder: "e.g. Won 1st place in college hackathon; Employee of the Month, March 2025"
	}
};
var MAX_DETAIL_CHARS = 1500;
/** Keeps only the details the user actually filled in for the boxes shown, trimmed and size-limited. */
function collectDetails(values, shown) {
	const out = [];
	for (const field of DETAIL_KEYS) {
		if (!shown.includes(field)) continue;
		const text = (values[field] ?? "").trim().slice(0, MAX_DETAIL_CHARS);
		if (text) out.push({
			field,
			text
		});
	}
	return out;
}
//#endregion
export { MAX_DETAIL_CHARS as a, clampScore as c, roleQuestion as d, scoreLabel as f, EXPERIENCE_LEVELS as i, collectDetails as l, DETAIL_FIELDS as n, MAX_RESUME_CHARS as o, DETAIL_KEYS as r, addSkills as s, CAREER_FIELDS as t, countWords as u };
