import type { ReactNode } from "react";
import { motion } from "framer-motion";
import GlowCard from "@/components/GlowCard";

type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  detail: string;
};

export default function EmptyState({ icon, title, detail }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
    >
      <GlowCard className="flex flex-col items-center gap-4 px-6 py-16 text-center" tilt={false}>
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/5 text-primary">
          {icon}
        </span>
        <div>
          <p className="font-mono text-sm text-white">{title}</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{detail}</p>
        </div>
      </GlowCard>
    </motion.div>
  );
}
