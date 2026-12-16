import { AlertTriangle, Check, X } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { CheckItem } from "@/lib/coach.shared";

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-hero border-b border-border pt-14 pb-10">
      <div className="wrap">
        <h1 className="text-[clamp(32px,4.4vw,52px)] leading-tight font-extrabold tracking-tight">
          {title}
        </h1>
        <p className="mt-2.5 max-w-[720px] text-[19px] text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "mb-6 rounded-[20px] border border-border bg-card p-6 shadow-card md:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ScoreRing({ score }: { score: number }) {
  return (
    <div
      className="score-ring"
      style={{ "--p": score } as CSSProperties}
      role="img"
      aria-label={`Score ${score} out of 100`}
    >
      <span className="grid size-[84px] place-items-center rounded-full bg-card">{score}</span>
    </div>
  );
}

const ICON = {
  ok: <Check className="size-5 text-success" aria-label="Good" />,
  warn: <AlertTriangle className="size-5 text-warning" aria-label="Could improve" />,
  bad: <X className="size-5 text-destructive" aria-label="Missing" />,
};

export function Checklist({ items }: { items: CheckItem[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 rounded-xl border border-border bg-surface px-3.5 py-3">
          <span className="mt-0.5 shrink-0">{ICON[item.status]}</span>
          <span>{item.message}</span>
        </li>
      ))}
    </ul>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

export function Stepper({ step, total }: { step: number; total: number }) {
  return (
    <div className="mb-5 flex gap-2" aria-label={`Step ${step + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-primary" : "bg-border")}
        />
      ))}
    </div>
  );
}
