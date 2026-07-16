import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/portfolio/section-header";
import { Coffee, Sparkles, GraduationCap, Zap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ayo Adekunle" },
      { name: "description", content: "Six years designing mobile products across three continents. Story, timeline, and philosophy." },
      { property: "og:title", content: "About — Ayo Adekunle" },
      { property: "og:description", content: "Designer, storyteller, systems thinker." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const timeline = [
  { year: "2025", title: "Freelance Lead Designer", place: "Studio of one · Worldwide" },
  { year: "2023", title: "Senior Product Designer", place: "Fintech scale-up · Remote" },
  { year: "2021", title: "Product Designer", place: "Health startup · Lagos" },
  { year: "2019", title: "BSc Computer Science", place: "University of Lagos" },
];

const facts = [
  { icon: Coffee, label: "Coffee lover" },
  { icon: Sparkles, label: "Pixel perfectionist" },
  { icon: GraduationCap, label: "Always learning" },
  { icon: Zap, label: "Available for freelance" },
];

function AboutPage() {
  return (
    <div className="pt-40 pb-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          eyebrow="About"
          title={<>Designer, storyteller, <span className="text-gradient">systems thinker.</span></>}
          description="I design mobile products the way I wish more were designed: warm, quick, and considered. Every interaction earns its place."
        />

        <div className="space-y-5 text-lg text-muted-foreground">
          <p>
            I grew up sketching interfaces in notebooks before I ever touched Figma. Six years and dozens of shipped apps later, I still believe the best designs feel inevitable — like they couldn't have been made any other way.
          </p>
          <p>
            My philosophy is simple: <span className="text-foreground">start with people, respect their attention, and sweat every transition.</span> I work best with founders and product teams who care about craft as much as speed.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {facts.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium">{label}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="font-display text-2xl font-semibold">Timeline</h3>
          <div className="mt-6 space-y-4">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year + t.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="grid grid-cols-[80px_1fr] items-center gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <span className="font-display text-2xl font-semibold text-gradient">{t.year}</span>
                <div>
                  <p className="font-semibold">{t.title}</p>
                  <p className="text-sm text-muted-foreground">{t.place}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
