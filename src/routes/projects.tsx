import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { SectionHeader } from "@/components/portfolio/section-header";
import { ProjectCard } from "@/components/portfolio/project-card";
import { projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Ayo Adekunle" },
      { name: "description", content: "Selected mobile product design work — case studies, apps, and design systems." },
      { property: "og:title", content: "Projects — Ayo Adekunle" },
      { property: "og:description", content: "Selected mobile product design work." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map(p => p.category)))], []);
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");

  const filtered = projects.filter((p) => {
    const inCat = cat === "All" || p.category === cat;
    const s = q.toLowerCase();
    const inQ = !s || p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s) || p.tags.some(t => t.toLowerCase().includes(s));
    return inCat && inQ;
  });

  return (
    <section className="pt-40 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Projects"
          title={<>Every ship, every <span className="text-gradient">detail.</span></>}
          description="Browse the full catalog. Filter by category or search for a specific product."
        />

        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search projects…"
              className="w-full rounded-full border border-border bg-card py-3 pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  cat === c
                    ? "border-primary bg-primary text-primary-foreground shadow-glow"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-3xl border border-dashed border-border p-16 text-center"
          >
            <p className="font-display text-2xl">Nothing matches yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">Try a different keyword or category.</p>
          </motion.div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
