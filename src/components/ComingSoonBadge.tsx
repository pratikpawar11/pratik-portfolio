import type { ReactNode } from "react";
import { Clock3 } from "lucide-react";

type ComingSoonBadgeProps = {
  icon?: ReactNode;
  label: string;
  variant?: "solid" | "outline";
  className?: string;
};

/**
 * Elegant disabled-state control for links that aren't live yet
 * (GitHub repo, live demo, resume, socials). Renders as a non-interactive
 * button so it never resolves to a broken link.
 */
export default function ComingSoonBadge({
  icon,
  label,
  variant = "outline",
  className = "",
}: ComingSoonBadgeProps) {
  const base =
    "inline-flex cursor-not-allowed items-center gap-2 rounded-lg font-mono text-xs transition-colors";
  const styles =
    variant === "solid"
      ? "border border-white/10 bg-white/[0.04] px-4 py-2 text-muted"
      : "border border-white/10 px-4 py-2 text-muted";

  return (
    <span
      className={`${base} ${styles} ${className}`}
      role="status"
      aria-label={`${label}: coming soon`}
      title="Coming soon"
    >
      {icon}
      {label}
      <span className="ml-1 flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-accent">
        <Clock3 className="h-2.5 w-2.5" />
        Soon
      </span>
    </span>
  );
}
