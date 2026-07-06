import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { FolderGit2, MessageSquare, ShieldCheck, Wifi, Cpu } from "lucide-react";
import { PROFILE, TYPING_ROLES } from "@/constants/data";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import ParticlesBackground from "@/components/ParticlesBackground";
import GlowCard from "@/components/GlowCard";
import ComingSoonBadge from "@/components/ComingSoonBadge";
import NetworkMap from "@/components/NetworkMap";
import profilePhoto from "@/assets/images/profile.jpg";
import useIsMobile from "@/hooks/useIsMobile";

export default function Hero() {
  const typed = useTypingEffect(TYPING_ROLES);
  const isMobile = useIsMobile();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      <div className="grid-backdrop absolute inset-0 bg-grid opacity-60" />
      {!isMobile && <ParticlesBackground />}
      <div className="absolute inset-0 bg-radial-fade" />

      <div className="section-shell relative z-10 grid grid-cols-1 items-center gap-14 py-0 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/5 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary status-dot" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-secondary">
              System Online — {PROFILE.status}
            </span>
          </div>

          <h1 className="font-heading text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
            {PROFILE.fullName}
            <span className="text-gradient">.</span>
            <br />
            {PROFILE.role}
          </h1>

          <p className="mt-3 font-mono text-sm text-muted md:text-base">
            {PROFILE.tagline}
          </p>

          <div className="mt-6 h-8 font-mono text-lg text-primary md:text-xl">
            <span className="text-muted">$</span> {typed}
            <span className="animate-blink ml-1 text-secondary">▌</span>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            I design and build full-stack applications with a security-first
            mindset — clean architecture, careful attention to detail, and
            interfaces people actually enjoy using.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            {PROFILE.resume.available ? (
              <a
                href={PROFILE.resume.url}
                download
                className="group flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-6 py-3 font-mono text-sm font-semibold text-background shadow-glow transition-transform hover:scale-105"
              >
                Download Resume
              </a>
            ) : (
              <ComingSoonBadge label="Download Resume" variant="solid" className="px-6 py-3" />
            )}
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 font-mono text-sm text-white transition-colors hover:border-primary/40 hover:text-primary"
            >
              <FolderGit2 className="h-4 w-4" />
              View Projects
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 font-mono text-sm text-white transition-colors hover:border-secondary/40 hover:text-secondary"
            >
              <MessageSquare className="h-4 w-4" />
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right: photo + live dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <GlowCard className="animate-float overflow-hidden p-2" tilt={false}>
            <div className="relative aspect-square w-full overflow-hidden rounded-xl">
              <img
                src={profilePhoto}
                alt={`${PROFILE.fullName}, ${PROFILE.role}`}
                width={900}
                height={900}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-secondary/30 bg-background/70 px-3 py-1 backdrop-blur-md">
                <ShieldCheck className="h-3 w-3 text-secondary" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-secondary">
                  Verified Profile
                </span>
              </div>
            </div>
          </GlowCard>

          <GlowCard className="mt-5 p-5" tilt={false}>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                network_status.log
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary status-dot animate-pulse-slow" />
                <span className="font-mono text-[10px] uppercase text-secondary">Live</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <StatCard icon={<Wifi className="h-4 w-4" />} label="Location" value="India" color="secondary" />
              <StatCard icon={<Cpu className="h-4 w-4" />} label="Status" value="Open to Work" color="primary" />
            </div>

            <div className="relative mt-4 h-28 overflow-hidden rounded-xl border border-white/5 bg-black/20">
              <div className="absolute inset-0 grid-backdrop bg-grid opacity-20" />
              {!isMobile && <NetworkMap />}
            </div>
          </GlowCard>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  color: "primary" | "secondary";
}) {
  const colorClass = color === "primary" ? "text-primary" : "text-secondary";
  return (
    <div className="rounded-xl border border-white/5 bg-black/20 p-4">
      <div className={`mb-2 flex items-center gap-2 ${colorClass}`}>
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
          {label}
        </span>
      </div>
      <p className="font-heading text-lg font-bold text-white">{value}</p>
    </div>
  );
}
