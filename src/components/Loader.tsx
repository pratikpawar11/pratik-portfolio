import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const BOOT_LINES = [
  "Initializing Secure Portfolio...",
  "Loading Components...",
  "Connecting to Secure Server...",
  "Authenticating User...",
  "Portfolio Ready",
];

type LoaderProps = {
  onComplete: () => void;
};

export default function Loader({ onComplete }: LoaderProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const totalDuration = 2600;
    const tickRate = 30;
    const steps = totalDuration / tickRate;
    let currentStep = 0;

    const progressTimer = setInterval(() => {
      currentStep += 1;
      const pct = Math.min(100, Math.round((currentStep / steps) * 100));
      setProgress(pct);
      setLineIndex(
        Math.min(
          BOOT_LINES.length - 1,
          Math.floor((pct / 100) * BOOT_LINES.length)
        )
      );
      if (pct >= 100) {
        clearInterval(progressTimer);
        setTimeout(() => setIsDone(true), 450);
        setTimeout(onComplete, 950);
      }
    }, tickRate);

    return () => clearInterval(progressTimer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid-backdrop absolute inset-0 bg-grid opacity-40" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-card/60 shadow-glow">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-2xl border-t-2 border-primary/70"
              />
              <ShieldCheck className="h-9 w-9 text-primary" strokeWidth={1.5} />
            </div>

            <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-muted">
              Pratik Pawar / Secure Boot
            </p>

            <div className="h-6 font-mono text-sm text-primary md:text-base">
              <AnimatePresence mode="wait">
                <motion.span
                  key={lineIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {BOOT_LINES[lineIndex]}
                  <span className="ml-1 animate-blink">▌</span>
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-white/5 md:w-80">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 font-mono text-xs text-muted">{progress}%</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
