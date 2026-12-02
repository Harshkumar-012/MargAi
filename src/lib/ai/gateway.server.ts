import { GatewayError, streamResponse, type ResponsesInputItem } from "@lovable.dev/ai-gateway";
import type { ZodType } from "zod";

export const COACH_MODEL = "openai/gpt-6.1-sol" as const;

export function friendlyGatewayError(err: unknown): Error {
  if (err instanceof GatewayError) {
    if (err.code === "payment_required") {
      return new Error("AI credits are currently exhausted. Please top up credits and try again.");
    }
    if (err.code === "rate_limit") {
      return new Error("The AI service is busy right now. Please wait a moment and try again.");
    }
    return new Error("The AI coach could not complete your request right now. Please try again.");
  }
  return err instanceof Error ? err : new Error("Something went wrong. Please try again.");
}

async function collectStreamText(
  stream: Awaited<ReturnType<typeof streamResponse<typeof COACH_MODEL>>>,
): Promise<string> {
  let out = "";
  for await (const event of stream) {
    if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
      out += event.delta;
    }
  }
  return out.trim();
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
    const stream = await streamResponse({
      model: COACH_MODEL,
      instructions,
      input: prompt,
      text: {
        format: {
          type: "json_schema",
          name,
          strict: true,
          schema: jsonSchema,
        },
      },
    });
    const raw = await collectStreamText(stream);
    if (!raw) throw new Error("The AI returned an empty response. Please try again.");
    return validator.parse(JSON.parse(raw));
  } catch (err) {
    throw friendlyGatewayError(err);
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
  const dataUrl = `data:${mimeType};base64,${base64}`;
  const contentPart =
    mimeType === "application/pdf"
      ? ({ type: "input_file", filename: fileName, file_data: dataUrl } as const)
      : ({ type: "input_image", image_url: dataUrl, detail: "auto" } as const);

  const input: ResponsesInputItem[] = [
    {
      role: "user",
      content: [
        {
          type: "input_text",
          text: "Extract all readable resume text from this file verbatim. Preserve headings and bullet points as plain text. Return only the extracted resume text with no commentary.",
        },
        contentPart,
      ],
    },
  ];

  try {
    const stream = await streamResponse({
      model: COACH_MODEL,
      input,
    });
    return await collectStreamText(stream);
  } catch (err) {
    throw friendlyGatewayError(err);
  }
}