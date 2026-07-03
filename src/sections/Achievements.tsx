import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Hammer, BookOpen, Target as TargetIcon, Flag } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GlowCard from "@/components/GlowCard";
import { FOCUS_AREAS } from "@/constants/data";

const categoryIcon: Record<string, ReactNode> = {
  Building: <Hammer className="h-4 w-4" />,
  Practicing: <TargetIcon className="h-4 w-4" />,
  Learning: <BookOpen className="h-4 w-4" />,
  Goal: <Flag className="h-4 w-4" />,
};

export default function Achievements() {
  return (
    <section id="focus" className="section-shell relative">
      <SectionHeading
        eyebrow="07 · Active Processes"
        title="Currently Building & Learning"
        description="What I'm actively working on right now, in plain terms."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FOCUS_AREAS.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <GlowCard className="flex h-full gap-4 p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/5 text-secondary">
                {categoryIcon[item.category]}
              </span>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  {item.category}
                </span>
                <h3 className="mt-1 font-heading text-sm font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
