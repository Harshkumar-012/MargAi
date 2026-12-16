import { Building2, Info } from "lucide-react";
import { useState } from "react";

import type { CompanyMatch } from "@/lib/coach.shared";
import { cn } from "@/lib/utils";

function CompanyLogo({ name, domain }: { name: string; domain: string }) {
  const [failed, setFailed] = useState(false);
  const cleanDomain = domain
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .trim();
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  if (!cleanDomain || failed) {
    return (
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-soft text-sm font-bold text-primary">
        {initials || <Building2 className="size-5" />}
      </div>
    );
  }

  return (
    <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface p-1.5">
      <img
        src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(cleanDomain)}&sz=64`}
        alt={`${name} logo`}
        className="size-7 object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function matchTone(pct: number): string {
  if (pct >= 80) return "text-success";
  if (pct >= 65) return "text-primary";
  return "text-warning";
}

function barTone(pct: number): string {
  if (pct >= 80) return "bg-success";
  if (pct >= 65) return "bg-primary";
  return "bg-warning";
}

export function CompanyMatches({
  matches,
  title = "Best Company Matches",
  subtitle = "Companies where your current skills and qualifications align best.",
}: {
  matches: CompanyMatch[];
  title?: string;
  subtitle?: string;
}) {
  if (!matches.length) return null;

  return (
    <div className="mt-6">
      <div className="mb-4">
        <h4 className="text-[19px] font-bold">{title}</h4>
        <p className="text-muted-foreground">{subtitle}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {matches.map((company) => (
          <div
            key={company.name}
            className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CompanyLogo name={company.name} domain={company.domain} />
                  <div>
                    <h5 className="text-base font-bold leading-tight">{company.name}</h5>
                    {company.domain ? (
                      <span className="text-xs text-muted-foreground">{company.domain}</span>
                    ) : null}
                  </div>
                </div>
                <span
                  className={cn(
                    "text-lg font-extrabold tabular-nums",
                    matchTone(company.matchPercentage),
                  )}
                >
                  {company.matchPercentage}%
                </span>
              </div>

              <div
                className="mt-3 h-2 w-full overflow-hidden rounded-full bg-soft"
                aria-hidden="true"
              >
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    barTone(company.matchPercentage),
                  )}
                  style={{ width: `${Math.max(5, Math.min(100, company.matchPercentage))}%` }}
                />
              </div>

              <p className="mt-3 text-sm text-foreground">{company.reason}</p>

              {company.suitableRoles.length > 0 && (
                <div className="mt-3">
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Suitable roles
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {company.suitableRoles.map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-border bg-soft px-2.5 py-0.5 text-xs font-medium"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {company.missingSkills.length > 0 && (
              <div className="mt-3 border-t border-border pt-3">
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Skills to improve match
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {company.missingSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      + {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        <span>
          Match percentages are AI-generated estimates based on your skills, qualifications,
          experience, and typical role requirements — not actual hiring probabilities or guaranteed
          selection chances.
        </span>
      </p>
    </div>
  );
}
