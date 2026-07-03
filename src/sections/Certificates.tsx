import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, X, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GlowCard from "@/components/GlowCard";
import EmptyState from "@/components/EmptyState";
import { CERTIFICATES, type Certificate } from "@/constants/data";

export default function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null);

  if (CERTIFICATES.length === 0) {
    return (
      <section id="certificates" className="section-shell relative">
        <SectionHeading
          eyebrow="06 · Verified Credentials"
          title="Certificates"
          description="Courses and credentials that back up the skills above."
        />
        <EmptyState
          icon={<Award className="h-5 w-5" />}
          title="No certificates published yet"
          detail="Credentials will appear here as courses and certifications are completed."
        />
      </section>
    );
  }

  return (
    <section id="certificates" className="section-shell relative">
      <SectionHeading
        eyebrow="06 · Verified Credentials"
        title="Certificates"
        description="Courses and credentials that back up the skills above."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATES.map((cert, i) => (
          <motion.button
            key={cert.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            onClick={() => setActive(cert)}
            className="text-left"
          >
            <GlowCard className="flex h-full flex-col p-5">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-primary">
                <Award className="h-5 w-5" />
              </span>
              <h3 className="font-heading text-sm font-bold text-white">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
              <p className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-widest text-secondary">
                {cert.date}
              </p>
            </GlowCard>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel glow-border w-full max-w-md rounded-2xl p-8"
            >
              <div className="mb-4 flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-primary">
                  <Award className="h-5 w-5" />
                </span>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close certificate preview"
                  className="text-muted transition-colors hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                {active.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{active.issuer}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-secondary">
                Issued {active.date}
              </p>
              <a
                href={active.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2.5 font-mono text-xs font-semibold text-background shadow-glow"
              >
                <ExternalLink className="h-4 w-4" /> View Credential
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
