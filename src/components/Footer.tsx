import type { ReactNode } from "react";
import { Github, Linkedin, Mail, ShieldCheck, Clock3 } from "lucide-react";
import { PROFILE } from "@/constants/data";

function SocialIcon({
  icon,
  label,
  href,
  available,
}: {
  icon: ReactNode;
  label: string;
  href?: string;
  available: boolean;
}) {
  if (!available) {
    return (
      <span
        className="relative flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-white/10 text-muted/50"
        role="status"
        aria-label={`${label}: coming soon`}
        title="Coming soon"
      >
        {icon}
        <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-background bg-accent/80 text-background">
          <Clock3 className="h-2 w-2" />
        </span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors hover:border-primary/40 hover:text-primary"
    >
      {icon}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="section-shell flex flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-card/60 text-primary">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="font-heading text-sm font-bold tracking-widest text-white">
            {PROFILE.name}<span className="text-primary">.</span>SYS
          </span>
        </div>

        <div className="flex items-center gap-4">
          <SocialIcon
            icon={<Github className="h-4 w-4" />}
            label="GitHub"
            href={PROFILE.github.url}
            available={PROFILE.github.available}
          />
          <SocialIcon
            icon={<Linkedin className="h-4 w-4" />}
            label="LinkedIn"
            href={PROFILE.linkedin.url}
            available={PROFILE.linkedin.available}
          />
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
