import { motion } from "framer-motion";
import { SectionHeader } from "./section-header";
import { ProjectCard } from "./project-card";
import { skills, tools, process, testimonials, projects } from "@/lib/portfolio-data";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Star, Coffee, Sparkles, GraduationCap, Zap, Mail, MapPin, Send } from "lucide-react";
import { useEffect, useState } from "react";

export function FeaturedProjects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Selected work"
            title={<>Projects that ship, <span className="text-gradient">and stick.</span></>}
            description="A handful of mobile products I've designed end-to-end — from problem framing to pixel-perfect handoff."
          />
          <Link to="/projects" className="hidden shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-primary sm:inline-flex">
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Process"
          title={<>A workflow tuned for <span className="text-gradient">real outcomes.</span></>}
          description="Eight steps from ambiguity to impact — I move fast, but never past the user."
          align="center"
        />
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-semibold text-gradient">{p.step}</span>
                <span className="h-2 w-2 rounded-full bg-primary" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Skills"
          title={<>Deep craft across the <span className="text-gradient">design stack.</span></>}
        />
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="cursor-default rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:bg-primary/10"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ToolsSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Toolkit"
          title={<>Tools I <span className="text-gradient">reach for daily.</span></>}
          align="center"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {tools.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6, rotate: -3 }}
              className="group flex flex-col items-center gap-3"
            >
              <div className="relative grid h-20 w-20 place-items-center rounded-3xl border border-border bg-card font-display text-2xl font-bold shadow-elegant transition-all group-hover:border-primary group-hover:shadow-glow">
                <span className="text-gradient">{t.short}</span>
              </div>
              <p className="text-xs font-medium text-muted-foreground">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Testimonials"
          title={<>Kind words from <span className="text-gradient">people I've built with.</span></>}
          align="center"
        />
        <div className="relative">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-3xl p-10 text-center shadow-elegant"
          >
            <div className="mx-auto flex justify-center gap-1">
              {Array.from({ length: testimonials[i].rating }).map((_, k) => (
                <Star key={k} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-2xl font-display text-2xl leading-snug sm:text-3xl">
              "{testimonials[i].quote}"
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow font-display font-bold text-primary-foreground">
                {testimonials[i].name.charAt(0)}
              </div>
              <div className="text-left">
                <p className="font-semibold">{testimonials[i].name}</p>
                <p className="text-xs text-muted-foreground">{testimonials[i].role} · {testimonials[i].company}</p>
              </div>
            </div>
          </motion.div>
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Show testimonial ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-2 bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSnippet() {
  const funFacts = [
    { icon: Coffee, label: "Coffee lover" },
    { icon: Sparkles, label: "Pixel perfectionist" },
    { icon: GraduationCap, label: "Always learning" },
    { icon: Zap, label: "Available for freelance" },
  ];
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-elegant" style={{ background: "linear-gradient(160deg, oklch(0.62 0.22 285), oklch(0.75 0.2 320))" }}>
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-[10rem] font-bold text-white/20">Abel</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="glass rounded-2xl p-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Currently</p>
                <p className="mt-1 font-display text-lg">Freelancing worldwide</p>
              </div>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-8 glass rounded-2xl px-4 py-3 shadow-elegant"
          >
            <p className="text-xs text-muted-foreground">6 years shipping</p>
            <p className="font-display text-xl font-semibold text-gradient">Mobile-first</p>
          </motion.div>
        </motion.div>

        <div>
          <SectionHeader
            eyebrow="About"
            title={<>Designer, storyteller, <span className="text-gradient">systems thinker.</span></>}
            description="I've spent the last six years designing mobile products for startups and studios across three continents. My work sits at the intersection of empathy and engineering — soft on people, sharp on details."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {funFacts.map(({ icon: Icon, label }, i) => (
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
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold hover:border-primary"
          >
            More about me <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const items = [
    { label: "Onboarding", h: 260, from: "#6C63FF", to: "#A78BFA" },
    { label: "Dashboard", h: 340, from: "#4ADE80", to: "#22C55E" },
    { label: "Auth", h: 220, from: "#F472B6", to: "#EC4899" },
    { label: "Commerce", h: 300, from: "#F97316", to: "#FB923C" },
    { label: "Finance", h: 240, from: "#38BDF8", to: "#0EA5E9" },
    { label: "Healthcare", h: 320, from: "#A78BFA", to: "#8B5CF6" },
    { label: "Education", h: 260, from: "#FBBF24", to: "#F59E0B" },
    { label: "Food delivery", h: 280, from: "#EF4444", to: "#F97316" },
    { label: "Fitness", h: 300, from: "#10B981", to: "#059669" },
  ];
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Gallery"
          title={<>A visual journal of <span className="text-gradient">shipped screens.</span></>}
        />
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.06 }}
              whileHover={{ y: -6 }}
              className="mb-4 break-inside-avoid overflow-hidden rounded-3xl border border-border shadow-elegant"
              style={{ height: it.h, background: `linear-gradient(160deg, ${it.from}, ${it.to})` }}
            >
              <div className="flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between text-white/90">
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur">{it.label}</span>
                  <span className="text-[11px] opacity-70">2025</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-2/3 rounded-full bg-white/40" />
                  <div className="h-2 w-1/3 rounded-full bg-white/30" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactCta() {
  return (
    <section id="contact-cta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border p-10 text-center shadow-elegant sm:p-16" style={{ background: "linear-gradient(160deg, oklch(0.22 0.06 285), oklch(0.15 0.03 265))" }}>
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 50% 0%, oklch(0.62 0.22 285 / 0.4), transparent 60%)" }} />
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
              <Send className="h-3 w-3" /> Let's talk
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-6xl">
              Let's Build Something{" "}
              <span className="text-gradient">Amazing.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Have a product idea, a redesign, or a design system challenge? I'd love to hear about it.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="mailto:hello@abel.design" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold hover:border-primary">
                <Mail className="h-4 w-4" /> hello@abel.design
              </a>
            </div>
            <p className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" /> Based in Lagos · Working worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
