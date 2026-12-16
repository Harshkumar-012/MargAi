import { MAX_UPLOAD_BYTES } from "./coach.shared";
import { extractResumeText } from "./coach.functions";

export const ACCEPTED_RESUME_FILES = ".txt,.pdf,.docx,image/png,image/jpeg,image/webp";

type AiMime = "application/pdf" | "image/png" | "image/jpeg" | "image/webp";

function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/** Reads resume text from an uploaded file. TXT/DOCX are read in the browser; PDF and images are read by the AI. */
export async function readResumeFile(file: File): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES)
    throw new Error("That file is larger than 6 MB. Try a smaller file or paste the text.");
  const name = file.name.toLowerCase();

  if (name.endsWith(".txt") || file.type === "text/plain") return (await file.text()).trim();

  if (name.endsWith(".docx")) {
    const mod = await import("mammoth/mammoth.browser.js");
    const mammoth = (mod as unknown as { default?: typeof mod }).default ?? mod;
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value.trim();
  }

  let mimeType: AiMime | null = null;
  if (name.endsWith(".pdf") || file.type === "application/pdf") mimeType = "application/pdf";
  else if (file.type === "image/png") mimeType = "image/png";
  else if (file.type === "image/jpeg") mimeType = "image/jpeg";
  else if (file.type === "image/webp") mimeType = "image/webp";
  if (!mimeType) throw new Error("Unsupported file type. Please use TXT, PDF, DOCX, PNG or JPG.");

  const { text } = await extractResumeText({
    data: { fileName: file.name, mimeType, base64: toBase64(await file.arrayBuffer()) },
  });
  return text.trim();
}
