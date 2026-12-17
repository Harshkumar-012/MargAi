import { redirect } from "@tanstack/react-router";
import { checkVerifiedUser } from "@/lib/auth.functions";
import { createFileRoute } from "@tanstack/react-router";
import { Copy, Download, FileText, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import ResumeTemplate from "@/components/resume-template";

import { BulletList, Checklist, PageHead, Panel, ScoreRing, Stepper } from "@/components/coach-ui";
import { CompanyMatches } from "@/components/company-matches";
import { ResumeInput, type ResumeSource } from "@/components/resume-input";
import { MissingDetailsForm, ReviewFindings } from "@/components/resume-review";
import { Button } from "@/components/ui/button";
import { analyzeResume, improveResume } from "@/lib/coach.functions";
import {
  EXPERIENCE_LEVELS,
  MIN_RESUME_CHARS,
  roleQuestion,
  scoreLabel,
  type CheckItem,
  type ExperienceLevel,
  type ExtraDetail,
} from "@/lib/coach.shared";
import { readResumeFile } from "@/lib/resume-file";


export const Route = createFileRoute("/resume")({
  beforeLoad: async () => {
    try {
      await checkVerifiedUser();
    } catch {
      throw redirect({ to: "/login" });
    }
  },

  head: () => ({
    meta: [
      { title: "Resume Help | MargAi" },
      {
        name: "description",
        content:
          "See concise resume feedback, best company matches with match percentages, fill in missing details, and download an AI-rewritten resume.",
      },
      { property: "og:title", content: "Resume Help | MargAi" },
      {
        property: "og:description",
        content: "AI resume analysis, company matching, and rewrite you can download.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumePage,
});


type Analysis = Awaited<ReturnType<typeof analyzeResume>>;
type Improved = Awaited<ReturnType<typeof improveResume>> & { target: string | null };

function errorMessage(e: unknown) {
  return e instanceof Error && e.message ? e.message : "Something went wrong. Please try again.";
}

async function resolveText(src: ResumeSource): Promise<string | null> {
  if (src.mode === "paste") return src.text.trim();
  if (!src.file) {
    toast.error("Please choose a file to upload, or switch to the text option.");
    return null;
  }
  return readResumeFile(src.file);
}

function Spinner({ busy, children }: { busy: boolean; children: ReactNode }) {
  return busy ? <Loader2 className="animate-spin" /> : <>{children}</>;
}

function ResumePage() {
  /* ---- checklist flow ---- */
  const [step, setStep] = useState(0);
  const [exp, setExp] = useState<ExperienceLevel | "">("");
  const [prev, setPrev] = useState("");
  const [cSource, setCSource] = useState<ResumeSource>({ mode: "upload", file: null });
  const [cBusy, setCBusy] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [checklistText, setChecklistText] = useState("");
  const rq = roleQuestion(exp);

  /* ---- AI improver ---- */
  const [aSource, setASource] = useState<ResumeSource>({ mode: "upload", file: null });
  const [job, setJob] = useState("");
  const [aBusy, setABusy] = useState<string | null>(null);
  const [aAnalysis, setAAnalysis] = useState<Analysis | null>(null);
  const [aText, setAText] = useState("");
  const [improved, setImproved] = useState<Improved | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const submitChecklist = async () => {
    try {
      setCBusy("Reading your resume...");
      const text = await resolveText(cSource);
      if (text === null) return;
      if (text.length < MIN_RESUME_CHARS) {
        toast.error(
          "Could not find enough resume text. Try a clearer file or use the text option.",
        );
        return;
      }
      setCBusy("Analyzing resume & matching companies...");
      const result = await analyzeResume({
        data: {
          resumeText: text,
          experienceLevel: exp as ExperienceLevel,
          previousRole: prev.trim(),
        },
      });
      setChecklistText(text);
      setAnalysis(result);
      setStep(3);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setCBusy(null);
    }
  };

  const runImprove = async (
    text: string,
    target: string | null,
    level: ExperienceLevel | null,
    extraDetails: ExtraDetail[] = [],
  ) => {
    if (text.length < MIN_RESUME_CHARS) {
      toast.error("Could not find enough resume text. Try a clearer file or use the text option.");
      return;
    }
    setABusy("Rewriting your resume...");
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    try {
      const result = await improveResume({
        data: { resumeText: text, targetJob: target, experienceLevel: level, extraDetails },
      });
      setImproved({ ...result, target });
      requestAnimationFrame(() =>
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setABusy(null);
    }
  };

  const submitImprove = async () => {
    try {
      setABusy("Reading your resume...");
      const text = await resolveText(aSource);
      if (text === null) return;
      if (text.length < MIN_RESUME_CHARS) {
        toast.error(
          "Could not find enough resume text. Try a clearer file or use the text option.",
        );
        return;
      }
      setABusy("Analyzing resume & matching companies...");
      const result = await analyzeResume({
        data: {
          resumeText: text,
          experienceLevel: exp || null,
          previousRole: job.trim() || prev.trim() || null,
        },
      });
      setAText(text);
      setAAnalysis(result);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setABusy(null);
    }
  };

  const need = () => {
    if (!improved) toast.error("Improve your resume first.");
    return improved?.rewrittenResume ?? null;
  };
  const copy = async () => {
    const text = need();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard.");
    } catch {
      toast.error("Copy failed. Select the text and copy manually.");
    }
  };
  const downloadTxt = () => {
    const text = need();
    if (!text) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = "improved-resume.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  };
 
const downloadPdf = () => {
  if (!improved?.resumeData) {
    toast.error("Improve your resume first.");
    return;
  }

  const resumeElement = document.getElementById("resume-template");

  if (!resumeElement) {
    toast.error("Resume template not found.");
    return;
  }

  const w = window.open("", "_blank");

  if (!w) {
    toast.error("Please allow pop-ups to download the PDF.");
    return;
  }

  const resumeHTML = resumeElement.outerHTML;

  w.document.open();
  w.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Improved Resume</title>
        <style>
          @page {
            size: A4;
            margin: 12mm;
          }

          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            padding: 0;
            background: white;
            color: #111;
            font-family: Arial, sans-serif;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          #resume-template {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          @media print {
            body {
              background: white;
            }
          }
        </style>
      </head>

      <body>
        ${resumeHTML}
      </body>
    </html>
  `);

  w.document.close();
  w.focus();

  setTimeout(() => {
    w.print();
  }, 500);
};


  return (
    <div className="page-enter">
      <PageHead title="Resume Help">
        Find every mistake and gap in your resume, see your best company matches, fill in what's
        missing, then get a rewritten version you can download.
      </PageHead>

      <section className="py-[70px]">
        <div className="wrap">
          {/* CHECKLIST FLOW */}
          <Panel>
            <h3 className="mb-1.5 text-2xl font-bold">Get your resume review</h3>
            <p className="mb-5 text-muted-foreground">
              Tell us about your experience and upload your resume to get concise feedback and
              company matches.
            </p>
            <Stepper step={step} total={4} />

            {step === 0 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!exp) {
                    toast.error("Please select your experience level.");
                    return;
                  }
                  setStep(1);
                }}
              >
                <label htmlFor="exp" className="field-label">
                  Experience level
                </label>
                <select
                  id="exp"
                  className="field"
                  value={exp}
                  onChange={(e) => setExp(e.target.value as ExperienceLevel)}
                >
                  <option value="">Select experience level</option>
                  {EXPERIENCE_LEVELS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
                <div className="mt-5 flex gap-3">
                  <Button type="submit" variant="hero" size="pill">
                    Continue
                  </Button>
                </div>
              </form>
            )}

            {step === 1 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!prev.trim()) {
                    toast.error(rq.missing);
                    return;
                  }
                  setStep(2);
                }}
              >
                <h4 className="text-[19px] font-bold">{rq.heading}</h4>
                <label htmlFor="prev" className="field-label">
                  {rq.label}
                </label>
                <input
                  id="prev"
                  className="field"
                  maxLength={120}
                  value={prev}
                  onChange={(e) => setPrev(e.target.value)}
                  placeholder={rq.placeholder}
                />
                <div className="mt-5 flex gap-3">
                  <Button
                    type="button"
                    variant="heroOutline"
                    size="pill"
                    onClick={() => setStep(0)}
                  >
                    Back
                  </Button>
                  <Button type="submit" variant="hero" size="pill">
                    Continue
                  </Button>
                </div>
              </form>
            )}

            {step === 2 && (
              <div>
                <h4 className="text-[19px] font-bold">Upload your resume</h4>
                <p className="mb-4 text-muted-foreground">
                  Upload your resume or paste your resume text below.
                </p>
                <ResumeInput value={cSource} onChange={setCSource} />
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="heroOutline"
                    size="pill"
                    onClick={() => setStep(1)}
                    disabled={!!cBusy}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    variant="hero"
                    size="pill"
                    onClick={submitChecklist}
                    disabled={!!cBusy}
                  >
                    {cBusy ? (
                      <>
                        <Loader2 className="animate-spin" /> {cBusy}
                      </>
                    ) : (
                      "Submit Resume"
                    )}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && analysis && (
              <div>
                <h4 className="mb-4 text-[19px] font-bold">Your Resume Review</h4>
                <div className="mb-5 flex items-center gap-5">
                  <ScoreRing score={analysis.score} />
                  <div>
                    <b className="text-lg">{scoreLabel(analysis.score)}</b>
                    <p className="text-muted-foreground">
                      {exp} · {rq.short}: {prev} · {analysis.words} words
                    </p>
                  </div>
                </div>
                <h4 className="mb-3 text-[19px] font-bold">What we found in your resume</h4>
                <ReviewFindings review={analysis.review} />

                <CompanyMatches matches={analysis.companyMatches} />

                <h4 className="mt-6 text-[19px] font-bold">Resume help for you</h4>
                <p className="mb-3 text-muted-foreground">
                  Based on your answers: {exp} · {prev}
                </p>
                <div className="grid gap-5 md:grid-cols-2">
                  <Panel className="mb-0">
                    <h4 className="mb-2 font-bold">🎯 For your experience level</h4>
                    <BulletList items={analysis.levelTips} />
                  </Panel>
                  <Panel className="mb-0">
                    <h4 className="mb-2 font-bold">💼 For your {rq.short.toLowerCase()}</h4>
                    <BulletList
                      items={[
                        ...analysis.roleTips,
                        ...(analysis.keywords.length
                          ? [`Keywords to include if true: ${analysis.keywords.join(", ")}.`]
                          : []),
                      ]}
                    />
                  </Panel>
                </div>
                <div className="mt-6 border-t border-border pt-6">
                  <MissingDetailsForm
                    key={checklistText}
                    missingDetails={analysis.missingDetails}
                    busy={aBusy}
                    onSubmit={(details) =>
                      runImprove(checklistText, prev.trim() || null, exp || null, details)
                    }
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    variant="heroOutline"
                    size="pill"
                    onClick={() => {
                      setStep(2);
                      setAnalysis(null);
                      setCSource({ mode: "upload", file: null });
                    }}
                  >
                    <RotateCcw /> Analyze another resume
                  </Button>
                  <Button
                    variant="heroOutline"
                    size="pill"
                    onClick={() => {
                      setStep(0);
                      setAnalysis(null);
                    }}
                  >
                    Start over
                  </Button>
                </div>
              </div>
            )}
          </Panel>

          {/* AI IMPROVER */}
          <Panel>
            <h3 className="mb-1.5 text-2xl font-bold">Improve your resume with AI</h3>
            <p className="mb-5 text-muted-foreground">
              Upload your resume or paste the text and add the job you want. We'll show concise
              feedback, best company matches, ask for any missing details, then write an improved
              version you can download.
            </p>
            <ResumeInput
              value={aSource}
              onChange={setASource}
              uploadLabel="Upload your resume"
              pasteLabel="Resume text"
            />
            <label htmlFor="job" className="field-label">
              Target job title
            </label>
            <input
              id="job"
              className="field"
              maxLength={120}
              value={job}
              onChange={(e) => setJob(e.target.value)}
              placeholder="e.g. Marketing Manager"
            />
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="hero" size="pill" onClick={submitImprove} disabled={!!aBusy}>
                {aBusy ? (
                  <>
                    <Loader2 className="animate-spin" /> {aBusy}
                  </>
                ) : (
                  <>
                    <Sparkles /> Review my resume
                  </>
                )}
              </Button>
              {aAnalysis && (
                <Button
                  type="button"
                  variant="heroOutline"
                  size="pill"
                  onClick={() => {
                    setAAnalysis(null);
                    setAText("");
                    setASource({ mode: "upload", file: null });
                  }}
                >
                  <RotateCcw /> Analyze another resume
                </Button>
              )}
            </div>

            {aAnalysis && (
              <div className="mt-8 border-t border-border pt-6">
                <div className="mb-5 flex items-center gap-5">
                  <ScoreRing score={aAnalysis.score} />
                  <div>
                    <b className="text-lg">{scoreLabel(aAnalysis.score)}</b>
                    <p className="text-muted-foreground">{aAnalysis.words} words</p>
                  </div>
                </div>
                <h4 className="mb-3 text-[19px] font-bold">What we found in your resume</h4>
                <ReviewFindings review={aAnalysis.review} />
                <CompanyMatches matches={aAnalysis.companyMatches} />
                <div className="mt-6 border-t border-border pt-6">
                  <MissingDetailsForm
                    key={aText}
                    missingDetails={aAnalysis.missingDetails}
                    busy={aBusy}
                    onSubmit={(details) =>
                      runImprove(aText, job.trim() || prev.trim() || null, exp || null, details)
                    }
                  />
                </div>
              </div>
            )}
          </Panel>

          {/* RESULT */}
          <div ref={resultRef} className="scroll-mt-24">
            <Panel>
              <h3 className="mb-3.5 text-2xl font-bold">Your improved resume</h3>
              <div className="no-print mb-4 flex flex-wrap gap-3">
                <Button variant="heroOutline" size="pill" onClick={copy}>
                  <Copy /> Copy
                </Button>
                <Button variant="heroOutline" size="pill" onClick={downloadPdf}>
                  <Download /> Download PDF
                </Button>
                <Button variant="heroOutline" size="pill" onClick={downloadTxt}>
                  <FileText /> Download TXT
                </Button>
              </div>

              {aBusy && !improved ? (
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Spinner busy>{null}</Spinner> {aBusy}
                </p>
              ) : improved ? (
                <div className={aBusy ? "opacity-50 transition-opacity" : "transition-opacity"}>
                  <div className="mb-5 flex items-center gap-5">
                    <ScoreRing score={improved.score} />
                    <div>
                      <b className="text-lg">Resume score: {improved.score}/100</b>
                      <p className="text-muted-foreground">
                        {improved.words} words
                        {improved.target ? ` · Target: ${improved.target}` : ""}
                      </p>
                    </div>
                  </div>
                  <h4 className="mb-2 font-bold">Top fixes</h4>
                  <Checklist
                    items={
                      improved.topFixes.length
                        ? (improved.topFixes as CheckItem[])
                        : [{ status: "ok", message: "No major issues found. Nice work!" }]
                    }
                  />
                  <h4 className="mt-5 mb-2 font-bold">Rewritten resume</h4>
                  <div className="overflow-x-auto rounded-lg border bg-white">
                    <ResumeTemplate resume={improved.resumeData} />
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">
                  Your score, feedback and rewritten resume will appear here.
                </p>
              )}
            </Panel>
          </div>
        </div>
      </section>
    </div>
  );
}
