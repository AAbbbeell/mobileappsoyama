import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";
import { PhoneMockup } from "./phone-mockup";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-elegant transition-shadow hover:shadow-glow"
    >
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="absolute inset-0 z-10"
        aria-label={`View ${project.name} case study`}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}33, transparent 60%)` }}
      />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground">
          {project.category}
        </span>
        <span className="text-xs text-muted-foreground">{project.year}</span>
      </div>

      <div className="relative mt-6 flex h-64 items-center justify-center overflow-hidden rounded-2xl" style={{ background: `linear-gradient(160deg, ${project.color}22, ${project.accent}11)` }}>
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
          className="scale-[0.55] origin-center"
        >
          <PhoneMockup color={project.color} accent={project.accent} />
        </motion.div>
      </div>

      <div className="relative mt-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-semibold">{project.name}</h3>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>{project.role}</span>
        </div>
      </div>
    </motion.div>
  );
}
