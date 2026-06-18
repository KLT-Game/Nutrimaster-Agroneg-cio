import { motion } from "framer-motion";

type Props = {
  className?: string;
  opacity?: number;
  animate?: boolean;
};

/**
 * Topographic contour-line motif — the signature brand element.
 * Inspired by Mato Grosso terrain maps. Used as ambient background.
 */
export function TopoLines({ className = "", opacity = 0.18, animate = true }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <radialGradient id="topo-fade" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="topo-mask">
          <rect width="800" height="600" fill="url(#topo-fade)" />
        </mask>
      </defs>
      <g
        mask="url(#topo-mask)"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinecap="round"
      >
        {[...Array(11)].map((_, i) => {
          const r = 60 + i * 38;
          const d = `M${400 - r},300 C${400 - r},${300 - r * 0.55} ${400 + r},${300 - r * 0.55} ${400 + r},300 C${400 + r},${300 + r * 0.55} ${400 - r},${300 + r * 0.55} ${400 - r},300 Z`;
          const Path = animate ? motion.path : "path";
          return (
            <Path
              key={i}
              d={d}
              {...(animate
                ? {
                    initial: { pathLength: 0, opacity: 0 },
                    whileInView: { pathLength: 1, opacity: 1 },
                    viewport: { once: true, margin: "-10%" },
                    transition: { duration: 1.6, delay: i * 0.06, ease: "easeOut" },
                  }
                : {})}
            />
          );
        })}
      </g>
    </svg>
  );
}
