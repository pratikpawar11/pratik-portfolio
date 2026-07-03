import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Send, FileDown } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GlowCard from "@/components/GlowCard";
import ComingSoonBadge from "@/components/ComingSoonBadge";
import { PROFILE } from "@/constants/data";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Placeholder submit handler — wire up to an email service (e.g. Formspree, EmailJS) in production.
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-shell relative">
      <SectionHeading
        eyebrow="08 · Open Channel"
        title="Contact"
        description="Have a role, project, or question in mind? Send a transmission."
        align="center"
      />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* Terminal */}
        <GlowCard className="overflow-hidden p-0" tilt={false}>
          <div className="flex items-center gap-2 border-b border-white/5 bg-black/30 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-danger/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <span className="h-3 w-3 rounded-full bg-secondary/70" />
            <span className="ml-3 font-mono text-xs text-muted">
              contact@pratik-terminal:~
            </span>
          </div>
          <div className="space-y-3 p-6 font-mono text-sm">
            <TerminalLine prompt="$" text="whoami" />
            <TerminalLine text={PROFILE.fullName} muted />
            <TerminalLine prompt="$" text="cat contact_info.json" />
            <div className="space-y-3 pl-4">
              <InfoRow icon={<Mail className="h-4 w-4" />} label="email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} />
              <InfoRow icon={<MapPin className="h-4 w-4" />} label="location" value={PROFILE.location} />
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <Github className="h-4 w-4 text-muted" />
                <span className="text-muted">github:</span>
                <ComingSoonBadge label="Profile" variant="outline" />
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <Linkedin className="h-4 w-4 text-muted" />
                <span className="text-muted">linkedin:</span>
                <ComingSoonBadge label="Profile" variant="outline" />
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <FileDown className="h-4 w-4 text-muted" />
                <span className="text-muted">resume:</span>
                <ComingSoonBadge label="Download" variant="outline" />
              </div>
            </div>
            <TerminalLine prompt="$" text="status --check" />
            <TerminalLine text="✓ Ready to respond within 24 hours" accent />
          </div>
        </GlowCard>

        {/* Form */}
        <GlowCard className="p-6 md:p-8" tilt={false}>
          {status === "sent" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-secondary/30 bg-secondary/10 text-secondary">
                <Send className="h-5 w-5" />
              </span>
              <p className="font-mono text-sm text-secondary">
                Message transmitted successfully.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-2 font-mono text-xs text-muted underline decoration-dotted underline-offset-4 hover:text-white"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <Field
                label="Name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="Your full name"
                required
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="you@example.com"
                required
              />
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-muted">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What would you like to talk about?"
                  className="w-full resize-none rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-muted/50 focus:border-primary/50 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-accent px-6 py-3 font-mono text-sm font-semibold text-background shadow-glow transition-transform hover:scale-[1.02]"
              >
                <Send className="h-4 w-4" /> Transmit Message
              </button>
            </form>
          )}
        </GlowCard>
      </div>
    </section>
  );
}

function TerminalLine({
  prompt,
  text,
  muted,
  accent,
}: {
  prompt?: string;
  text: string;
  muted?: boolean;
  accent?: boolean;
}) {
  return (
    <p
      className={
        accent ? "text-secondary" : muted ? "text-muted" : "text-white"
      }
    >
      {prompt && <span className="mr-2 text-primary">{prompt}</span>}
      {text}
    </p>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <span className="flex items-center gap-2 text-white/90 transition-colors hover:text-primary">
      {icon}
      <span className="text-muted">{label}:</span> {value}
    </span>
  );
  return (
    <div className="text-xs sm:text-sm">
      {href ? (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-muted">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder:text-muted/50 focus:border-primary/50 focus:outline-none"
      />
    </div>
  );
}
