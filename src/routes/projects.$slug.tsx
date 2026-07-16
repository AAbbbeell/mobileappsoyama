import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { projects } from "@/lib/portfolio-data";
import { PhoneMockup } from "@/components/portfolio/phone-mockup";
import { SectionHeader } from "@/components/portfolio/section-header";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Case study — Ayo Adekunle" }, { name: "robots", content: "noindex" }] };
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.name} — Case Study` },
        { name: "description", content: project.description },
        { property: "og:title", content: `${project.name} — Case Study` },
        { property: "og:description", content: project.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${project.slug}` },
      ],
      links: [{ rel: "canonical", href: `/projects/${project.slug}` }],
    };
  },
  component: CaseStudy,
});

function CaseStudy() {
  const { project } = Route.useLoaderData();
  const p = project;

  return (
    <article className="pb-24">
      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-20" style={{ background: `linear-gradient(160deg, ${p.color}22, transparent 60%)` }}>
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium">{p.category}</span>
                <span className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">{p.year}</span>
                <span className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">{p.role}</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl"
              >
                {p.name}
              </motion.h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">{p.overview}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t: string) => (
                  <span key={t} className="rounded-full bg-secondary/70 px-3 py-1 text-xs text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="relative"
            >
              <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                <PhoneMockup color={p.color} accent={p.accent} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview grid */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { l: "Role", v: p.role },
            { l: "Year", v: p.year },
            { l: "Category", v: p.category },
            { l: "Platform", v: "iOS · Android" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.l}</p>
              <p className="mt-2 font-display text-xl">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem / Solution / Outcome */}
      <section className="mx-auto max-w-7xl space-y-16 px-6 py-8">
        {[
          { eyebrow: "The problem", title: "What we were solving", body: p.problem },
          { eyebrow: "The solution", title: "How we designed it", body: p.solution },
          { eyebrow: "The outcome", title: "The measurable result", body: p.outcome },
        ].map((b, i) => (
          <motion.div
            key={b.eyebrow}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-[1fr_2fr]"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-primary">{b.eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{b.title}</h2>
            </div>
            <p className="text-lg text-muted-foreground">{b.body}</p>
          </motion.div>
        ))}
      </section>

      {/* Design system */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeader eyebrow="Design system" title={<>The system behind the <span className="text-gradient">surface.</span></>} />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Colors</p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {[p.color, p.accent, "#111827", "#050505"].map((c) => (
                <div key={c} className="aspect-square rounded-xl border border-border" style={{ background: c }} />
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Typography</p>
            <p className="mt-4 font-display text-3xl">Space Grotesk</p>
            <p className="mt-1 text-sm text-muted-foreground">Inter · Body copy</p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Components</p>
            <div className="mt-4 space-y-2">
              {["Buttons", "Cards", "Inputs", "Sheets"].map((c) => (
                <div key={c} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-success" /> {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lessons */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="rounded-3xl border border-border glass p-10">
          <p className="text-xs uppercase tracking-widest text-primary">Lessons learned</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Ship early, then design deeply.</h2>
          <p className="mt-4 text-muted-foreground">
            Every project reinforces the same lesson: your first design is a hypothesis. The real design happens in the second, third, and fourth pass — once real people have used it.
          </p>
        </div>
      </section>

      {/* Next */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-center justify-between gap-6">
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-primary">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <NextProject slug={p.slug} />
        </div>
      </section>
    </article>
  );
}

function NextProject({ slug }: { slug: string }) {
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: next.slug }}
      className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
    >
      Next: {next.name}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
