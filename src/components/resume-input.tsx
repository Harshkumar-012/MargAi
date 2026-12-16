import { FileUp } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { ACCEPTED_RESUME_FILES } from "@/lib/resume-file";

export type ResumeSource = { mode: "upload"; file: File | null } | { mode: "paste"; text: string };

export function ResumeInput({
  value,
  onChange,
  uploadLabel = "Upload Resume",
  pasteLabel = "Paste Resume Text",
}: {
  value: ResumeSource;
  onChange: (v: ResumeSource) => void;
  uploadLabel?: string;
  pasteLabel?: string;
}) {
  const id = useId();
  const [dragging, setDragging] = useState(false);
  const [lastFile, setLastFile] = useState<File | null>(null);
  const [lastText, setLastText] = useState("");

  const setFile = (file: File | null) => {
    setLastFile(file);
    onChange({ mode: "upload", file });
  };

  return (
    <div>
      <div className="mb-3.5 flex flex-wrap gap-2.5" role="tablist">
        <Button
          type="button"
          role="tab"
          variant="chip"
          size="pill"
          aria-selected={value.mode === "upload"}
          data-active={value.mode === "upload"}
          onClick={() => onChange({ mode: "upload", file: lastFile })}
        >
          {uploadLabel}
        </Button>
        <Button
          type="button"
          role="tab"
          variant="chip"
          size="pill"
          aria-selected={value.mode === "paste"}
          data-active={value.mode === "paste"}
          onClick={() => onChange({ mode: "paste", text: lastText })}
        >
          {pasteLabel}
        </Button>
      </div>

      {value.mode === "upload" ? (
        <>
          <label
            htmlFor={id}
            className="dropzone"
            data-dragging={dragging}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              const f = e.dataTransfer.files[0];
              if (f) setFile(f);
            }}
          >
            <FileUp className="mx-auto mb-2 size-8 text-primary" aria-hidden="true" />
            <b className="text-primary">Click to browse</b> or drop your resume here
            <br />
            <small>
              {value.file
                ? `✔ ${value.file.name} selected`
                : "TXT, PDF, DOCX, PNG or JPG · up to 6 MB"}
            </small>
          </label>
          <input
            id={id}
            type="file"
            accept={ACCEPTED_RESUME_FILES}
            className="sr-only"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </>
      ) : (
        <textarea
          className="field min-h-[180px] resize-y"
          placeholder="Paste your resume text here..."
          aria-label="Resume text"
          value={value.text}
          onChange={(e) => {
            setLastText(e.target.value);
            onChange({ mode: "paste", text: e.target.value });
          }}
        />
      )}
    </div>
  );
}
