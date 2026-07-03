import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
};

export default function GlowCard({
  children,
  className = "",
  tilt = true,
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ transform: string }>({
    transform: "rotateX(0deg) rotateY(0deg)",
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(800px) rotateX(${y * -8}deg) rotateY(${
        x * 8
      }deg) scale3d(1.015,1.015,1.015)`,
    });
  };

  const handleMouseLeave = () => {
    setStyle({ transform: "rotateX(0deg) rotateY(0deg)" });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: style.transform, transition: "transform 0.25s ease" }}
      className={`glass-panel glow-border relative rounded-2xl shadow-card ${className}`}
    >
      {children}
    </motion.div>
  );
}
