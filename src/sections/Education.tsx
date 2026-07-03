import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { EDUCATION } from "@/constants/data";

export default function Education() {
  return (
    <section id="education" className="section-shell relative">
      <SectionHeading
        eyebrow="04 · Access Log"
        title="Education Timeline"
        description="Academic checkpoints, in the order they were completed."
      />

      <div className="relative ml-3 border-l border-white/10 pl-8 md:ml-6 md:pl-12">
        {EDUCATION.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative mb-12 last:mb-0"
          >
            <span
              className={`absolute -left-[41px] top-1 flex h-8 w-8 items-center justify-center rounded-full border bg-card shadow-glow md:-left-[57px] ${
                item.current ? "border-secondary/60" : "border-primary/40"
              }`}
            >
              <GraduationCap className={`h-4 w-4 ${item.current ? "text-secondary" : "text-primary"}`} />
            </span>

            <div className="glass-panel rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-base font-bold text-white">
                    {item.title}
                  </h3>
                  {item.current && (
                    <span className="flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary status-dot animate-pulse-slow" />
                      In Progress
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{item.institution}</p>
              <p className="mt-2 text-sm text-white/80">{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
