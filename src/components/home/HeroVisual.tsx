import { motion } from 'framer-motion';

interface Node {
  x: number;
  y: number;
}

const nodes: Node[] = [
  { x: 20, y: 90 },
  { x: 90, y: 40 },
  { x: 90, y: 160 },
  { x: 170, y: 20 },
  { x: 170, y: 115 },
  { x: 170, y: 200 },
  { x: 250, y: 70 },
  { x: 250, y: 165 },
  { x: 320, y: 30 },
  { x: 320, y: 120 },
  { x: 320, y: 220 },
  { x: 390, y: 85 },
  { x: 390, y: 180 },
];

const edges: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 6],
  [4, 6],
  [4, 7],
  [5, 7],
  [6, 8],
  [6, 9],
  [7, 9],
  [7, 10],
  [8, 11],
  [9, 11],
  [9, 12],
  [10, 12],
  [11, 12],
];

export default function HeroVisual() {
  return (
    <div className="hero-visual" role="img" aria-label="Abstract network diagram representing connected software systems">
      <svg
        className="hero-structure"
        viewBox="0 0 410 260"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="#282C34"
            strokeWidth={1.5}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.05, ease: 'easeOut' }}
          />
        ))}
        {nodes.map((node, i) => (
          <motion.circle
            key={i}
            cx={node.x}
            cy={node.y}
            r={i % 4 === 0 ? 6 : 4}
            fill={i % 4 === 0 ? '#C6A16B' : '#111317'}
            stroke={i % 4 === 0 ? '#C6A16B' : '#3a3f4a'}
            strokeWidth={1.5}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.06, ease: 'backOut' }}
          />
        ))}
      </svg>
    </div>
  );
}
