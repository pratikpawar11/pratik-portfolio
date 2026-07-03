import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GlowCard from "@/components/GlowCard";
import EmptyState from "@/components/EmptyState";
import { EXPERIENCE, PROFILE } from "@/constants/data";

export default function Experience() {
  return (
    <section id="experience" className="section-shell relative">
      <SectionHeading
        eyebrow="05 · Deployment History"
        title="Experience"
        description="Where I've applied what I've learned outside the classroom."
      />

      {EXPERIENCE.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-5 w-5" />}
          title={PROFILE.status}
          detail="No formal work experience yet — actively looking for a first Software Engineering internship to change that."
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlowCard className="h-full p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs text-muted">{exp.company}</p>
                  </div>
                  <span className="ml-auto font-mono text-[11px] uppercase tracking-widest text-primary">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted">{exp.detail}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
