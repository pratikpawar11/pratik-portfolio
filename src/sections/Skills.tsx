import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import GlowCard from "@/components/GlowCard";
import { SKILLS } from "@/constants/data";

const accentMap: Record<string, { text: string; bar: string }> = {
  primary: { text: "text-primary", bar: "from-primary to-primary/40" },
  secondary: { text: "text-secondary", bar: "from-secondary to-secondary/40" },
  accent: { text: "text-accent", bar: "from-accent to-accent/40" },
};

export default function Skills() {
  return (
    <section id="skills" className="section-shell relative">
      <SectionHeading
        eyebrow="02 · Capability Matrix"
        title="Skills & Technologies"
        description="Tools and languages I use to design, build, and secure full-stack applications."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((category, ci) => {
          const accent = accentMap[category.accent] ?? accentMap.primary;
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
            >
              <GlowCard className="h-full p-6">
                <h3 className={`mb-5 font-heading text-sm font-bold uppercase tracking-widest ${accent.text}`}>
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm text-white">{skill.name}</span>
                        <span className="font-mono text-[11px] text-muted">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${accent.bar}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
