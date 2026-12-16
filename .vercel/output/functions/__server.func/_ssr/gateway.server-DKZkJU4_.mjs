import { t as GoogleGenAI } from "../_libs/@google/genai.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gateway.server-DKZkJU4_.js
var COACH_MODEL = "gemini-3.5-flash-lite";
var MAX_RETRIES = 3;
var RETRY_DELAYS = [
	1e3,
	2e3,
	4e3
];
function getGeminiClient() {
	const apiKey = process.env.GEMINI_API_KEY;
	if (!apiKey) throw new Error("GEMINI_API_KEY is missing from the server environment.");
	return new GoogleGenAI({ apiKey });
}
function getErrorStatus(err) {
	if (!err || typeof err !== "object") return void 0;
	const error = err;
	if (typeof error.status === "number") return error.status;
	if (typeof error.code === "number") return error.code;
	const match = (error.message ?? "").match(/\b(429|500|502|503|504)\b/);
	return match ? Number(match[1]) : void 0;
}
function isRetryableError(err) {
	const status = getErrorStatus(err);
	return [
		429,
		500,
		502,
		503,
		504
	].includes(status ?? 0);
}
async function generateWithRetry(operation) {
	for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) try {
		return await operation();
	} catch (err) {
		if (attempt === MAX_RETRIES || !isRetryableError(err)) throw err;
		const delay = RETRY_DELAYS[attempt];
		console.warn(`Gemini temporary error (${getErrorStatus(err)}). Retrying in ${delay / 1e3} seconds. Attempt ${attempt + 1}/${MAX_RETRIES}.`);
		await new Promise((resolve) => setTimeout(resolve, delay));
	}
	throw new Error("Gemini request failed after multiple retries.");
}
function handleGeminiError(err) {
	console.error("GEMINI API ERROR:", err);
	if (err instanceof Error) return new Error(err.message);
	return /* @__PURE__ */ new Error("Gemini could not complete your request. Please try again.");
}
async function runStructuredJson({ name, instructions, prompt, jsonSchema, validator }) {
	try {
		const ai = getGeminiClient();
		const raw = (await generateWithRetry(() => ai.models.generateContent({
			model: COACH_MODEL,
			contents: prompt,
			config: {
				systemInstruction: instructions,
				responseMimeType: "application/json",
				responseJsonSchema: jsonSchema
			}
		}))).text;
		if (!raw) throw new Error(`Gemini returned an empty response for ${name}.`);
		const parsed = JSON.parse(raw);
		return validator.parse(parsed);
	} catch (err) {
		throw handleGeminiError(err);
	}
}
async function extractTextFromFile({ fileName, mimeType, base64 }) {
	try {
		const ai = getGeminiClient();
		const text = (await generateWithRetry(() => ai.models.generateContent({
			model: COACH_MODEL,
			contents: [{
				role: "user",
				parts: [{ text: `Extract all readable resume text from the file "${fileName}" verbatim. Preserve headings and bullet points as plain text. Return only the extracted resume text with no commentary.` }, { inlineData: {
					mimeType,
					data: base64
				} }]
			}]
		}))).text?.trim();
		if (!text) throw new Error("Gemini could not extract text from this file.");
		return text;
	} catch (err) {
		throw handleGeminiError(err);
	}
}
//#endregion
export { extractTextFromFile, runStructuredJson };
