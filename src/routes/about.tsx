import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageHead, Panel } from "@/components/coach-ui";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | मार्गAi" },
      {
        name: "description",
        content:
          "MargAi brings AI career advice and resume feedback together so you always know what to do next.",
      },
      { property: "og:title", content: "About मार्गAi" },
      { property: "og:description", content: "AI career advice and resume feedback in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const CARDS = [
  ["📈 Expert career advice", "Plan your next move with guidance matched to your field and level."],
  ["📄 Resume optimization", "Fix wording, structure and keywords so recruiters read to the end."],
  ["🏆 Achieve your goal", "Track progress from first draft to signed offer."],
  [
    "🔒 Private by design",
    "No account needed. Your resume is only used to create your feedback and is never stored.",
  ],
] as const;

function About() {
  return (
    <div className="page-enter">
      <PageHead title="About मार्गAi">
        MargAi brings career advice and resume feedback together so you always know what to do next.
      </PageHead>
      <section className="py-[70px]">
        <div className="wrap">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {CARDS.map(([title, text]) => (
              <Panel key={title} className="mb-0">
                <h4 className="mb-1.5 text-[19px] font-bold">{title}</h4>
                <p className="text-muted-foreground">{text}</p>
              </Panel>
            ))}
          </div>
          <Button asChild variant="hero" size="xl" className="mt-8">
            <Link to="/resume">
              Get started <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
