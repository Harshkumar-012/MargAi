
import { GoogleGenAI } from "@google/genai";
import type { ZodType } from "zod";

export const COACH_MODEL = "gemini-3.5-flash-lite" as const;

const MAX_RETRIES = 3;
const RETRY_DELAYS = [1000, 2000, 4000];

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from the server environment.");
  }

  return new GoogleGenAI({ apiKey });
}

function getErrorStatus(err: unknown): number | undefined {
  if (!err || typeof err !== "object") return undefined;

  const error = err as {
    status?: number;
    code?: number | string;
    message?: string;
  };

  if (typeof error.status === "number") return error.status;

  if (typeof error.code === "number") return error.code;

  const message = error.message ?? "";
  const match = message.match(/\b(429|500|502|503|504)\b/);

  return match ? Number(match[1]) : undefined;
}

function isRetryableError(err: unknown): boolean {
  const status = getErrorStatus(err);
  return [429, 500, 502, 503, 504].includes(status ?? 0);
}

async function generateWithRetry<T>(
  operation: () => Promise<T>,
): Promise<T> {
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await operation();
    } catch (err) {
      if (attempt === MAX_RETRIES || !isRetryableError(err)) {
        throw err;
      }

      const delay = RETRY_DELAYS[attempt];

      console.warn(
        `Gemini temporary error (${getErrorStatus(err)}). Retrying in ${
          delay / 1000
        } seconds. Attempt ${attempt + 1}/${MAX_RETRIES}.`,
      );

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error("Gemini request failed after multiple retries.");
}

function handleGeminiError(err: unknown): Error {
  console.error("GEMINI API ERROR:", err);

  if (err instanceof Error) {
    return new Error(err.message);
  }

  return new Error("Gemini could not complete your request. Please try again.");
}

export async function runStructuredJson<T>({
  name,
  instructions,
  prompt,
  jsonSchema,
  validator,
}: {
  name: string;
  instructions: string;
  prompt: string;
  jsonSchema: Record<string, unknown>;
  validator: ZodType<T>;
}): Promise<T> {
  try {
    const ai = getGeminiClient();

    const response = await generateWithRetry(() =>
      ai.models.generateContent({
        model: COACH_MODEL,
        contents: prompt,
        config: {
          systemInstruction: instructions,
          responseMimeType: "application/json",
          responseJsonSchema: jsonSchema,
        },
      }),
    );

    const raw = response.text;

    if (!raw) {
      throw new Error(`Gemini returned an empty response for ${name}.`);
    }

    const parsed = JSON.parse(raw);

    return validator.parse(parsed);
  } catch (err) {
    throw handleGeminiError(err);
  }
}

export async function extractTextFromFile({
  fileName,
  mimeType,
  base64,
}: {
  fileName: string;
  mimeType: "application/pdf" | "image/png" | "image/jpeg" | "image/webp";
  base64: string;
}): Promise<string> {
  try {
    const ai = getGeminiClient();

    const response = await generateWithRetry(() =>
      ai.models.generateContent({
        model: COACH_MODEL,
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Extract all readable resume text from the file "${fileName}" verbatim. Preserve headings and bullet points as plain text. Return only the extracted resume text with no commentary.`,
              },
              {
                inlineData: {
                  mimeType,
                  data: base64,
                },
              },
            ],
          },
        ],
      }),
    );

    const text = response.text?.trim();

    if (!text) {
      throw new Error("Gemini could not extract text from this file.");
    }

    return text;
  } catch (err) {
    throw handleGeminiError(err);
  }
}
