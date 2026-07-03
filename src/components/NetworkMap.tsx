import { motion } from "framer-motion";

type Node = {
  id: string;
  x: number;
  y: number;
  label?: string;
  primary?: boolean;
};

const NODES: Node[] = [
  { id: "in", x: 168, y: 92, label: "IN", primary: true },
  { id: "sg", x: 218, y: 118 },
  { id: "ae", x: 118, y: 108 },
  { id: "de", x: 96, y: 52 },
  { id: "uk", x: 62, y: 40 },
  { id: "us", x: 24, y: 66 },
  { id: "jp", x: 246, y: 60 },
  { id: "au", x: 214, y: 168 },
];

const EDGES: [string, string][] = [
  ["in", "sg"],
  ["in", "ae"],
  ["in", "de"],
  ["de", "uk"],
  ["uk", "us"],
  ["in", "jp"],
  ["sg", "au"],
  ["ae", "de"],
];

const nodeMap: Record<string, Node> = NODES.reduce(
  (acc, n) => ({ ...acc, [n.id]: n }),
  {} as Record<string, Node>
);

/**
 * Lightweight abstract network map — not a literal geographic map, but a
 * SOC-dashboard-style node graph showing a global network with India as the
 * primary node. Pure SVG + Framer Motion, no external map tiles/images.
 */
export default function NetworkMap() {
  return (
    <svg
      viewBox="0 0 270 190"
      className="h-full w-full"
      role="img"
      aria-label="Animated diagram of a global network with India as the primary connected node"
    >
      <defs>
        <radialGradient id="nm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {EDGES.map(([a, b], i) => {
        const from = nodeMap[a];
        const to = nodeMap[b];
        return (
          <motion.line
            key={`${a}-${b}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="#00E5FF"
            strokeWidth={0.6}
            strokeOpacity={0.35}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ duration: 1.2, delay: i * 0.12, ease: "easeOut" }}
          />
        );
      })}

      {NODES.map((node, i) => (
        <g key={node.id}>
          {node.primary && (
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={10}
              fill="url(#nm-glow)"
              initial={{ opacity: 0.2, scale: 0.8 }}
              animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.8, 1.15, 0.8] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            />
          )}
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.primary ? 3 : 1.8}
            fill={node.primary ? "#00E5FF" : "#94A3B8"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
          />
          {node.label && (
            <text
              x={node.x}
              y={node.y - 8}
              textAnchor="middle"
              className="font-mono"
              fontSize="6"
              fill="#00E5FF"
              letterSpacing="1"
            >
              {node.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
