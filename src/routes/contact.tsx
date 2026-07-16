import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/portfolio/section-header";
import { Send, Mail, Linkedin, Dribbble, Instagram, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ayo Adekunle" },
      { name: "description", content: "Let's build something amazing. Send a project brief or say hello." },
      { property: "og:title", content: "Contact — Ayo Adekunle" },
      { property: "og:description", content: "Let's build something amazing." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-40 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Contact"
          title={<>Let's Build Something <span className="text-gradient">Amazing.</span></>}
          description="Tell me about your product, your team, and the outcome you want. I read every message."
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-border glass p-10 text-center"
            >
              <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
              <h3 className="mt-4 font-display text-3xl font-semibold">Message received.</h3>
              <p className="mt-2 text-muted-foreground">I'll reply within one business day. Meanwhile, enjoy the rest of the portfolio.</p>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name"><input required className={inputCls} placeholder="Your name" /></Field>
                <Field label="Email"><input type="email" required className={inputCls} placeholder="you@company.com" /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Project type">
                  <select className={inputCls} defaultValue="">
                    <option value="" disabled>Select a type</option>
                    <option>Mobile app design</option>
                    <option>Design system</option>
                    <option>UX audit</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="Budget">
                  <select className={inputCls} defaultValue="">
                    <option value="" disabled>Select a range</option>
                    <option>$5k – $10k</option>
                    <option>$10k – $25k</option>
                    <option>$25k – $50k</option>
                    <option>$50k+</option>
                  </select>
                </Field>
              </div>
              <Field label="Message">
                <textarea rows={5} required className={inputCls} placeholder="Tell me about your project…" />
              </Field>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.01] sm:w-auto"
              >
                Send message <Send className="h-4 w-4" />
              </button>
            </form>
          )}

          <div className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Direct</p>
              <div className="mt-4 space-y-3 text-sm">
                <a href="mailto:hello@ayo.design" className="flex items-center gap-3 hover:text-foreground text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary" /> hello@ayo.design
                </a>
                <p className="flex items-center gap-3 text-muted-foreground">
                  <span className="h-4 w-4 rounded-full bg-primary/20" /> +234 (0) 800 000 0000
                </p>
              </div>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Elsewhere</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  { icon: Linkedin, label: "LinkedIn" },
                  { icon: Dribbble, label: "Dribbble" },
                  { icon: Instagram, label: "Instagram" },
                ].map(({ icon: Icon, label }) => (
                  <a key={label} href="#" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium hover:border-primary">
                    <Icon className="h-4 w-4" /> {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-border glass p-6">
              <p className="font-display text-lg font-semibold">Response time</p>
              <p className="mt-1 text-sm text-muted-foreground">Usually within a business day. Currently booking Q1 2026.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputCls = "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
