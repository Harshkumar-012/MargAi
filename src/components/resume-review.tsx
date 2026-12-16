import {
  AlertCircle,
  AlertTriangle,
  Check,
  Lightbulb,
  Loader2,
  Plus,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  DETAIL_FIELDS,
  DETAIL_KEYS,
  MAX_DETAIL_CHARS,
  collectDetails,
  type DetailKey,
  type ExtraDetail,
  type ResumeReviewData,
} from "@/lib/coach.shared";
import { cn } from "@/lib/utils";

export type { ResumeReviewData };

function Group({
  icon,
  title,
  items,
  tone,
}: {
  icon: ReactNode;
  title: string;
  items: string[];
  tone: string;
}) {
  if (!items.length) return null;
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <h5 className={cn("mb-3 flex items-center gap-2 font-bold", tone)}>
        {icon} {title}{" "}
        <span className="text-sm font-semibold text-muted-foreground">({items.length})</span>
      </h5>
      <ul className="list-disc space-y-1.5 pl-5 text-sm">
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

/** Everything the AI found in the resume, grouped as concise one-line points. */
export function ReviewFindings({ review }: { review: ResumeReviewData }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Group
        icon={<X className="size-5" />}
        title="Mistakes"
        items={review.mistakes}
        tone="text-destructive"
      />
      <Group
        icon={<Wrench className="size-5" />}
        title="Improvements"
        items={review.improvements}
        tone="text-primary"
      />
      <Group
        icon={<Lightbulb className="size-5" />}
        title="Suggestions"
        items={review.suggestions}
        tone="text-primary"
      />
      <Group
        icon={<AlertCircle className="size-5" />}
        title="Missing skills"
        items={review.missingSkills}
        tone="text-warning"
      />
      <Group
        icon={<AlertCircle className="size-5" />}
        title="Missing information"
        items={review.missing}
        tone="text-destructive"
      />
      <Group
        icon={<AlertTriangle className="size-5" />}
        title="Weak sections"
        items={review.weak}
        tone="text-warning"
      />
      <Group
        icon={<Check className="size-5" />}
        title="What's already good"
        items={review.good}
        tone="text-success"
      />
    </div>
  );
}

/** One box per missing section; the user fills only what applies, then generates the new resume. */
export function MissingDetailsForm({
  missingDetails,
  busy,
  onSubmit,
}: {
  missingDetails: { field: DetailKey; question: string }[];
  busy: string | null;
  onSubmit: (details: ExtraDetail[]) => void;
}) {
  const questions = new Map(missingDetails.map((d) => [d.field, d.question]));
  const [shown, setShown] = useState<DetailKey[]>(missingDetails.map((d) => d.field));
  const [values, setValues] = useState<Partial<Record<DetailKey, string>>>({});
  const others = DETAIL_KEYS.filter((k) => !shown.includes(k));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(collectDetails(values, shown));
      }}
    >
      <h4 className="text-[19px] font-bold">Add your missing details</h4>
      <p className="mb-4 text-muted-foreground">
        {missingDetails.length
          ? "We found these gaps in your resume. Fill in only the ones that apply to you and leave the rest empty — we'll add what you write to your new resume."
          : "We didn't find any missing sections. You can still add extra details below, or generate your resume now."}
      </p>

      <div className="space-y-4">
        {DETAIL_KEYS.filter((k) => shown.includes(k)).map((key) => {
          const id = `detail-${key}`;
          const value = values[key] ?? "";
          return (
            <div key={key}>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={id} className="field-label">
                  {DETAIL_FIELDS[key].label}
                  {questions.has(key) ? null : (
                    <span className="ml-2 text-sm font-normal text-muted-foreground">
                      (optional extra)
                    </span>
                  )}
                </label>
                <small className="text-muted-foreground">
                  {value.length}/{MAX_DETAIL_CHARS}
                </small>
              </div>
              {questions.get(key) ? (
                <p className="mb-1.5 text-sm text-muted-foreground">{questions.get(key)}</p>
              ) : null}
              <textarea
                id={id}
                className="field min-h-[96px] resize-y"
                maxLength={MAX_DETAIL_CHARS}
                placeholder={DETAIL_FIELDS[key].placeholder}
                value={value}
                onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
              />
            </div>
          );
        })}
      </div>

      {others.length ? (
        <div className="mt-5">
          <p className="mb-2 text-sm font-semibold text-muted-foreground">
            Want to add something else?
          </p>
          <div className="flex flex-wrap gap-2">
            {others.map((key) => (
              <Button
                key={key}
                type="button"
                variant="chip"
                onClick={() => setShown((s) => [...s, key])}
              >
                <Plus /> {DETAIL_FIELDS[key].label}
              </Button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-6">
        <Button type="submit" variant="hero" size="pill" disabled={!!busy}>
          {busy ? (
            <>
              <Loader2 className="animate-spin" /> {busy}
            </>
          ) : (
            <>
              <Sparkles /> Submit Details & Generate Resume
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
