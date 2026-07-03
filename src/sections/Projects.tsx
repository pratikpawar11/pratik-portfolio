import { motion } from "framer-motion";
import { Github, ExternalLink, Star, CheckCircle2, FolderPlus } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GlowCard from "@/components/GlowCard";
import ComingSoonBadge from "@/components/ComingSoonBadge";
import { PROJECTS } from "@/constants/data";

const statusColor: Record<string, string> = {
  Deployed: "text-secondary border-secondary/30 bg-secondary/5",
  "In Development": "text-primary border-primary/30 bg-primary/5",
  Archived: "text-muted border-white/10 bg-white/5",
};

export default function Projects() {
  const featured = PROJECTS.find((p) => p.featured);

  return (
    <section id="projects" className="section-shell relative">
      <SectionHeading
        eyebrow="03 · Deployed Systems"
        title="Projects"
        description="Applications I've architected and built end-to-end, from schema design to a working, demo-ready system."
      />

      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <GlowCard className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr]" tilt={false}>
            <div className="flex flex-col justify-center">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                  <Star className="h-3 w-3" /> Featured Project
                </span>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${statusColor[featured.status]}`}
                >
                  {featured.status}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">
                {featured.title}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
                Role: {featured.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {featured.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featured.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                {featured.github.available ? (
                  <a
                    href={featured.github.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 font-mono text-xs text-white transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Github className="h-4 w-4" /> Source
                  </a>
                ) : (
                  <ComingSoonBadge icon={<Github className="h-3.5 w-3.5" />} label="Source" />
                )}
                {featured.demo.available ? (
                  <a
                    href={featured.demo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2 font-mono text-xs font-semibold text-background shadow-glow"
                  >
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                ) : (
                  <ComingSoonBadge icon={<ExternalLink className="h-3.5 w-3.5" />} label="Live Demo" />
                )}
              </div>
            </div>

            <div className="relative flex flex-col justify-center rounded-xl border border-white/5 bg-black/30 p-6">
              <div className="grid-backdrop absolute inset-0 bg-grid opacity-30" />
              <p className="relative mb-3 font-mono text-xs text-muted">
                $ cat features.json
              </p>
              <ul className="relative space-y-2">
                {featured.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 font-mono text-xs text-white/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </GlowCard>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <GlowCard
          className="flex flex-col items-center gap-3 p-8 text-center"
          tilt={false}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-muted">
            <FolderPlus className="h-5 w-5" />
          </span>
          <p className="font-mono text-sm text-white">More Projects in Progress</p>
          <p className="max-w-md text-sm text-muted">
            New builds are added here as they're completed — check back soon.
          </p>
        </GlowCard>
      </motion.div>
    </section>
  );
}
