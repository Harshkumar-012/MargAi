import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MargAi — Build a stronger resume" },
      {
        name: "description",
        content:
          "Get AI resume reviews, a rewritten resume you can download, and career advice matched to your field and level.",
      },
      { property: "og:title", content: "MargAi — Build a stronger resume" },
      {
        property: "og:description",
        content: "AI resume reviews, rewrites and career advice to land your dream job.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const FEATURES = [
  {
    to: "/career",
    icon: "📈",
    title: "Expert career advice",
    text: "Plan your next move with guidance matched to your field and level.",
  },
  {
    to: "/resume",
    icon: "📄",
    title: "Resume optimization",
    text: "Fix wording, structure and keywords so recruiters read to the end.",
  },
  {
    to: "/about",
    icon: "🏆",
    title: "Achieve your goal",
    text: "Track progress from first draft to signed offer.",
  },
] as const;

function DeskIllustration() {
  return (
    <div className="relative hidden h-[560px] lg:block" aria-hidden="true">
      <div className="desk-blob absolute top-10 -right-16 h-[520px] w-[560px]" />
      <div className="desk-blob-2 absolute -right-24 -bottom-8 h-[300px] w-[230px] rounded-full" />
      <div className="desk-laptop absolute -top-2.5 -right-8 h-[190px] w-[300px] rounded-2xl" />
      <div className="absolute -top-2.5 right-[300px] w-[120px]">
        <div className="desk-leaves h-[70px] w-[120px]" />
        <div className="desk-pot mx-auto -mt-1.5 h-20 w-[84px]" />
      </div>
      <div className="desk-paper absolute top-[60px] right-[70px] h-[400px] w-[300px] rounded-md px-6 py-6">
        <h4 className="desk-paper-title">RESUME</h4>
        <small className="desk-paper-label">PROFILE</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <small className="desk-paper-label">EXPERIENCE</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <small className="desk-paper-label">EDUCATION</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
        <small className="desk-paper-label">SKILLS</small>
        <i className="desk-paper-line" />
        <i className="desk-paper-line" />
      </div>
      <div className="desk-pen absolute top-[230px] right-[360px] h-[250px] w-3 rounded-lg" />
    </div>
  );
}

function Home() {
  return (
    <div className="page-enter">
      <section className="bg-hero overflow-hidden">
        <div className="wrap grid items-center gap-8 py-12 lg:min-h-[600px] lg:grid-cols-[1.1fr_1fr] lg:py-0">
          <div>
            <h1 className="text-[clamp(40px,5.6vw,72px)] leading-[1.08] font-extrabold tracking-[-1.5px]">
              Build a Stronger Resume. <span className="text-primary">Grow</span> Your Career.
            </h1>
            <p className="mt-6 mb-8 max-w-[560px] text-[22px] text-muted-foreground">
              Get expert guidance, personalized resume reviews, and career advice to land your dream
              job.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/resume">
                  Start Your Journey <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
          <DeskIllustration />
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap grid gap-5 py-9 md:grid-cols-3">
          {FEATURES.map((f) => (
            <Link key={f.title} to={f.to} className="group flex items-center gap-4">
              <div className="grid size-[54px] shrink-0 place-items-center rounded-2xl border border-border bg-card text-[26px] transition-transform group-hover:-translate-y-0.5">
                {f.icon}
              </div>
              <div>
                <h3 className="text-[19px] font-bold">{f.title}</h3>
                <p className="text-[15px] text-muted-foreground">{f.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-[70px]">
        <div className="wrap">
          <h2 className="mb-3 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight">
            Improve your resume in two steps
          </h2>
          <p className="mb-9 text-lg text-muted-foreground">Simple, fast and clear.</p>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              [
                "Upload or paste your resume",
                "Our AI checks clarity, impact and how well it fits the role you want.",
              ],
              [
                "Apply the fixes",
                "See each suggestion, get a rewritten version and download it as PDF or text.",
              ],
            ].map(([title, text], i) => (
              <div
                key={title}
                className="flex gap-4 rounded-[18px] border border-border bg-card p-6"
              >
                <b className="grid size-[42px] shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  {i + 1}
                </b>
                <div>
                  <h4 className="text-lg font-bold">{title}</h4>
                  <p className="text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-band px-5 py-[70px] text-center text-primary-foreground">
        <h2 className="mb-3 text-[clamp(26px,3.4vw,40px)] font-extrabold">
          Your next role starts with a better resume
        </h2>
        <p className="mx-auto mb-7 max-w-[640px] text-lg opacity-90">
          MargAi brings career advice and resume feedback together so you always know what to do
          next.
        </p>
        <Button asChild variant="heroInverse" size="xl">
          <Link to="/resume">
            Get started <ArrowRight />
          </Link>
        </Button>
        
      </section>
    </div>
  );
}
