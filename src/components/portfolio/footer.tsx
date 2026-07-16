import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, Dribbble } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-glow font-display font-bold text-primary-foreground">A</span>
            <span className="font-display text-lg font-semibold">Ayo.design</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Designing mobile experiences people love to use.
          </p>
        </div>
        <div>
          <p className="font-display text-sm font-semibold text-muted-foreground">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-foreground text-muted-foreground">Home</Link></li>
            <li><Link to="/projects" className="hover:text-foreground text-muted-foreground">Projects</Link></li>
            <li><Link to="/about" className="hover:text-foreground text-muted-foreground">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground text-muted-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm font-semibold text-muted-foreground">Elsewhere</p>
          <div className="mt-4 flex gap-3">
            {[
              { icon: Mail, href: "mailto:hello@ayo.design", label: "Email" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Dribbble, href: "#", label: "Dribbble" },
              { icon: Instagram, href: "#", label: "Instagram" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-border px-6 pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Ayo Adekunle. Crafted with care.</p>
        <p>Available for freelance · Lagos / Remote</p>
      </div>
    </footer>
  );
}
