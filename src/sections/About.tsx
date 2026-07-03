import { motion } from "framer-motion";
import { ScanFace, Target } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GlowCard from "@/components/GlowCard";
import { IDENTITY_SCAN, ABOUT_PARAGRAPHS, PROFILE } from "@/constants/data";

export default function About() {
  return (
    <section id="about" className="section-shell relative">
      <SectionHeading
        eyebrow="01 · Identity Overview"
        title="Running identity scan..."
        description="A structured readout of who I am, in the same format a SOC dashboard would use to profile a verified user."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <GlowCard className="p-8">
          <div className="mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
            <ScanFace className="h-5 w-5 text-primary" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              identity_scan.json
            </span>
            <span className="ml-auto flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary status-dot" />
              <span className="font-mono text-[10px] uppercase text-secondary">
                Verified
              </span>
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {IDENTITY_SCAN.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="border-b border-white/5 pb-3"
              >
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  {item.value}
                </dd>
              </motion.div>
            ))}
          </dl>
        </GlowCard>

        <GlowCard className="flex flex-col justify-between p-8">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Target className="h-5 w-5 text-accent" />
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                about.md
              </span>
            </div>
            <div className="space-y-4">
              {ABOUT_PARAGRAPHS.map((para, i) => (
                <p key={i} className="text-sm leading-relaxed text-muted md:text-base">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-white/5 bg-black/20 p-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
              Current Status
            </p>
            <p className="mt-1 flex items-center gap-2 font-mono text-sm text-secondary">
              <span className="h-2 w-2 rounded-full bg-secondary status-dot animate-pulse-slow" />
              {PROFILE.status}
            </p>
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
