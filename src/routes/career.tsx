import { redirect } from "@tanstack/react-router";
import { checkVerifiedUser } from "@/lib/auth.functions";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2, Plus, RotateCcw, Sparkles, X } from "lucide-react";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { toast } from "sonner";

import { BulletList, PageHead, Panel } from "@/components/coach-ui";
import { CompanyMatches } from "@/components/company-matches";
import { ResumeInput, type ResumeSource } from "@/components/resume-input";
import { Button } from "@/components/ui/button";
import { careerGuidance, careerGuidanceFromResume } from "@/lib/coach.functions";
import {
  CAREER_FIELDS,
  EXPERIENCE_LEVELS,
  MAX_SKILLS,
  MAX_SKILL_CHARS,
  MIN_RESUME_CHARS,
  addSkills,
  type CareerField,
  type ExperienceLevel,
} from "@/lib/coach.shared";
import { readResumeFile } from "@/lib/resume-file";


export const Route = createFileRoute("/career")({
  beforeLoad: async () => {
    try {
      await checkVerifiedUser();
    } catch {
      throw redirect({ to: "/login" });
    }
  },

  head: () => ({
    meta: [
      { title: "Career Guidance | MargAi" },
      {
        name: "description",
        content:
          "Get a personalised AI career plan or upload your resume for a tailored career roadmap, company matches, and recommendations.",
      },
      { property: "og:title", content: "Career Guidance | MargAi" },
      {
        property: "og:description",
        content: "A personalised AI career plan and resume-based roadmap matched to your profile.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareerPage,
});


type Plan = Awaited<ReturnType<typeof careerGuidance>>;
type ResumeCareerPlan = Awaited<ReturnType<typeof careerGuidanceFromResume>>;

function CareerPage() {
  /* ---- existing field/level career plan ---- */
  const [field, setField] = useState<CareerField>("Technology");
  const [level, setLevel] = useState<ExperienceLevel>("Student or fresher");
  const [goal, setGoal] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillDraft, setSkillDraft] = useState("");
  const [planSkills, setPlanSkills] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [planFor, setPlanFor] = useState("");
  const [resumeGoal, setResumeGoal] = useState("");

  /* ---- new resume-based personalized career guidance ---- */
  const [rSource, setRSource] = useState<ResumeSource>({ mode: "upload", file: null });
  const [rBusy, setRBusy] = useState<string | null>(null);
  const [rPlan, setRPlan] = useState<ResumeCareerPlan | null>(null);

  const commitSkill = () => {
    if (!skillDraft.trim()) return;
    if (skills.length >= MAX_SKILLS) {
      toast.error(`You can add up to ${MAX_SKILLS} skills.`);
      return;
    }
    setSkills((s) => addSkills(s, skillDraft));
    setSkillDraft("");
  };
  const onSkillKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commitSkill();
    } else if (e.key === "Backspace" && !skillDraft && skills.length) {
      setSkills((s) => s.slice(0, -1));
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const allSkills = addSkills(skills, skillDraft);
      setSkills(allSkills);
      setSkillDraft("");
      const result = await careerGuidance({
        data: { field, level, skills: allSkills, goal: goal.trim() || null },
      });
      setPlan(result);
      setPlanFor(field);
      setPlanSkills(allSkills);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const submitResumeCareer = async () => {
    try {
      setRBusy("Reading your resume...");
      let text = "";
      if (rSource.mode === "paste") {
        text = rSource.text.trim();
      } else {
        if (!rSource.file) {
          toast.error(
            "Please choose a PDF or DOCX resume to upload, or switch to the text option.",
          );
          return;
        }
        text = await readResumeFile(rSource.file);
      }
      if (text.length < MIN_RESUME_CHARS) {
        toast.error("Could not find enough resume text. Try a clearer file or paste the text.");
        return;
      }
      setRBusy("Building your personalized career roadmap & company matches...");
      const result = await careerGuidanceFromResume({
        data: {
          resumeText: text,
          goal: resumeGoal.trim() || null,
        },
      });      setRPlan(result);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setRBusy(null);
    }
  };

  return (
    <div className="page-enter">
      <PageHead title="Career Guidance">
        Plan your next move with guidance matched to your field and level.
      </PageHead>
      <section className="py-[70px]">
        <div className="wrap">
          {/* NEW: Upload Resume for Personalized Career Guidance */}
          <Panel>
            <h3 className="mb-1.5 text-2xl font-bold">
              Upload Resume for Personalized Career Guidance
            </h3>
            <p className="mb-5 text-muted-foreground">
              Upload your resume (PDF/DOCX) or paste it to get a personalized career roadmap,
              matching companies, and tailored recommendations.
            </p>
            <ResumeInput
              value={rSource}
              onChange={setRSource}
              uploadLabel="Upload Resume (PDF/DOCX)"
              pasteLabel="Paste Resume Text"
            />

            <div className="mt-5">
              <label htmlFor="resumeGoal" className="field-label">
                Your goal
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </label>

              <input
                id="resumeGoal"
                type="text"
                className="field"
                maxLength={300}
                value={resumeGoal}
                onChange={(e) => setResumeGoal(e.target.value)}
                placeholder="e.g. I want to become a Full Stack Developer within 1 year"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="hero"
                size="pill"
                onClick={submitResumeCareer}
                disabled={!!rBusy}
              >
                {rBusy ? (
                  <>
                    <Loader2 className="animate-spin" /> {rBusy}
                  </>
                ) : (
                  <>
                    <Sparkles /> Analyze Resume for Career Guidance
                  </>
                )}
              </Button>
              {rPlan && (
                <Button
                  type="button"
                  variant="heroOutline"
                  size="pill"
                  onClick={() => {
                    setRPlan(null);
                    setRSource({ mode: "upload", file: null });
                  }}
                >
                  <RotateCcw /> Upload another resume
                </Button>
              )}
            </div>

            {rPlan && (
              <div
                className={
                  rBusy
                    ? "mt-8 border-t border-border pt-6 opacity-50 transition-opacity"
                    : "mt-8 border-t border-border pt-6 transition-opacity"
                }
              >
                <div className="mb-6 rounded-2xl border border-border bg-soft p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    Current Skill Level
                  </p>
                  <h4 className="mt-1 text-xl font-bold">{rPlan.currentSkillLevel}</h4>
                  <p className="mt-2 text-muted-foreground">{rPlan.summary}</p>
                </div>

                {/* A. Personalized Career Roadmap */}
                <h4 className="mb-4 text-xl font-bold">Personalized Career Roadmap</h4>
                <div className="grid gap-5 md:grid-cols-2">
                  <Panel className="mb-0">
                    <h5 className="mb-3 font-bold">🧭 Suitable career paths</h5>
                    <ul className="space-y-3">
                      {rPlan.roadmap.careerPaths.map((p) => (
                        <li key={p.title}>
                          <b>{p.title}</b>
                          <p className="text-sm text-muted-foreground">{p.why}</p>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                  <Panel className="mb-0">
                    <h5 className="mb-3 font-bold">🎯 Most relevant job roles</h5>
                    <ul className="space-y-3">
                      {rPlan.roadmap.relevantRoles.map((r) => (
                        <li key={r.title}>
                          <b>{r.title}</b>
                          <p className="text-sm text-muted-foreground">{r.why}</p>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">🔧 Skills to improve</h5>
                    <BulletList items={rPlan.roadmap.skillsToImprove} />
                  </Panel>
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">💻 Technologies & languages to learn</h5>
                    <div className="flex flex-wrap gap-2">
                      {rPlan.roadmap.technologiesToLearn.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Panel>
                </div>

                <Panel className="mt-5 mb-0">
                  <h5 className="mb-3 font-bold">🗺️ Step-by-step learning roadmap</h5>
                  <ol className="space-y-3">
                    {rPlan.roadmap.learningSteps.map((s, idx) => (
                      <li key={idx} className="rounded-xl border border-border bg-surface p-3.5">
                        <span className="text-xs font-bold uppercase tracking-wide text-primary">
                          {s.step}
                        </span>
                        <p className="font-semibold">{s.title}</p>
                        <p className="text-sm text-muted-foreground">{s.details}</p>
                      </li>
                    ))}
                  </ol>
                </Panel>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">📜 Recommended certifications</h5>
                    <BulletList items={rPlan.roadmap.certifications} />
                  </Panel>
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">🛠️ Recommended projects</h5>
                    <BulletList items={rPlan.roadmap.projects} />
                  </Panel>
                </div>

                {/* B. Career-Based Company Matching */}
                <CompanyMatches
                  matches={rPlan.companyMatches}
                  title="Career-Based Company Matches"
                  subtitle="Companies that match your current profile and career direction."
                />

                {/* C. Career Recommendations */}
                <h4 className="mt-8 mb-4 text-xl font-bold">Personalized Career Recommendations</h4>
                <div className="mb-5 rounded-2xl border border-border bg-soft p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                    Best Career Path
                  </p>
                  <p className="mt-1 font-medium">{rPlan.recommendations.bestCareerPath}</p>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">🎓 Suitable entry-level jobs & internships</h5>
                    <BulletList items={rPlan.recommendations.entryLevelJobsAndInternships} />
                  </Panel>
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">⚡ Skills to learn next</h5>
                    <BulletList items={rPlan.recommendations.skillsToLearnNext} />
                  </Panel>
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">🚀 Projects to build</h5>
                    <BulletList items={rPlan.recommendations.projectsToBuild} />
                  </Panel>
                  <Panel className="mb-0">
                    <h5 className="mb-2 font-bold">📅 Short-term & long-term goals</h5>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Short-term
                    </p>
                    <BulletList items={rPlan.recommendations.shortTermGoals} />
                    <p className="mt-3 mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Long-term
                    </p>
                    <BulletList items={rPlan.recommendations.longTermGoals} />
                  </Panel>
                </div>
              </div>
            )}
          </Panel>

          {/* EXISTING: Get your personalised plan */}
          <Panel>
            <h3 className="mb-1.5 text-2xl font-bold">Get your personalised plan</h3>
            <form onSubmit={submit}>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="gfield" className="field-label">
                    Your field
                  </label>
                  <select
                    id="gfield"
                    className="field"
                    value={field}
                    onChange={(e) => setField(e.target.value as CareerField)}
                  >
                    {CAREER_FIELDS.map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="glevel" className="field-label">
                    Your level
                  </label>
                  <select
                    id="glevel"
                    className="field"
                    value={level}
                    onChange={(e) => setLevel(e.target.value as ExperienceLevel)}
                  >
                    {EXPERIENCE_LEVELS.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>
              <label htmlFor="gskills" className="field-label">
                Your key skills{" "}
                <span className="font-normal text-muted-foreground">
                  (press Enter after each skill)
                </span>
              </label>
              <div className="field flex min-h-[52px] flex-wrap items-center gap-2 focus-within:border-primary">
                {skills.map((s) => (
                  <span key={s} className="skill-tag">
                    {s}
                    <button
                      type="button"
                      aria-label={`Remove ${s}`}
                      onClick={() => setSkills((list) => list.filter((x) => x !== s))}
                      className="rounded-full p-0.5 hover:bg-primary/15"
                    >
                      <X className="size-3.5" />
                    </button>
                  </span>
                ))}
                <input
                  id="gskills"
                  className="min-w-[160px] flex-1 bg-transparent outline-none"
                  maxLength={MAX_SKILL_CHARS * 3}
                  value={skillDraft}
                  onChange={(e) => setSkillDraft(e.target.value)}
                  onKeyDown={onSkillKey}
                  onBlur={commitSkill}
                  placeholder={
                    skills.length ? "Add another skill" : "e.g. Excel, Python, Communication"
                  }
                />
                {skillDraft.trim() && (
                  <Button type="button" variant="chip" size="sm" onClick={commitSkill}>
                    <Plus /> Add
                  </Button>
                )}
              </div>
              <label htmlFor="ggoal" className="field-label">
                Your goal <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input
                id="ggoal"
                className="field"
                maxLength={300}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Move from support into product management within a year"
              />
              <div className="mt-5">
                <Button type="submit" variant="hero" size="pill" disabled={busy}>
                  {busy ? (
                    <>
                      <Loader2 className="animate-spin" /> Building your plan...
                    </>
                  ) : (
                    <>
                      <Sparkles /> Show my guidance
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Panel>

          {plan && (
            <div className={busy ? "opacity-50 transition-opacity" : "transition-opacity"}>
              <p className="mb-6 rounded-2xl border border-border bg-soft p-5 text-lg">
                {plan.summary}
              </p>
              {plan.strengths.length > 0 && (
                <Panel>
                  <h4 className="mb-2 text-[19px] font-bold">💪 How your skills help you</h4>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {planSkills.map((s) => (
                      <span key={s} className="skill-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                  <BulletList items={plan.strengths} />
                </Panel>
              )}
              <div className="grid gap-5 lg:grid-cols-3">
                <Panel className="mb-0">
                  <h4 className="mb-3 text-[19px] font-bold">🎯 Roles to explore in {planFor}</h4>
                  <ul className="space-y-3">
                    {plan.roles.map((r) => (
                      <li key={r.title}>
                        <b>{r.title}</b>
                        <p className="text-muted-foreground">{r.why}</p>
                      </li>
                    ))}
                  </ul>
                </Panel>
                <Panel className="mb-0">
                  <h4 className="mb-3 text-[19px] font-bold">📌 Your focus right now</h4>
                  <BulletList items={plan.focus} />
                </Panel>
                <Panel className="mb-0">
                  <h4 className="mb-3 text-[19px] font-bold">🚀 Next moves</h4>
                  <BulletList items={plan.nextMoves} />
                </Panel>
              </div>
              {plan.skills.length > 0 && (
                <Panel className="mt-6">
                  <h4 className="mb-3 text-[19px] font-bold">
                    🧠 {planSkills.length ? "New skills worth learning" : "Skills worth learning"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {plan.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Panel>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
