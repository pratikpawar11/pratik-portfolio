import { useMousePosition } from "@/hooks/useMousePosition";

export default function MouseGlow() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 hidden transition-opacity duration-300 md:block"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(0,229,255,0.06), transparent 40%)`,
      }}
      aria-hidden="true"
    />
  );
}
