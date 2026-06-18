import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Full-width decorative swine imagery band. Sits between sections to break up
 * the long content flow with field photography. Decorative only (aria-hidden).
 */
export function ImageBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative h-[42vh] min-h-[280px] w-full overflow-hidden"
      style={{ backgroundColor: "var(--forest)" }}
    >
      <motion.img
        style={{ y }}
        src="https://images.unsplash.com/photo-1580682777666-24a7b3024e24?auto=format&fit=crop&w=2000&q=80"
        alt=""
        loading="lazy"
        className="absolute inset-0 h-[124%] w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--forest) 55%, transparent) 0%, color-mix(in oklab, var(--forest) 75%, transparent) 100%)",
        }}
      />
    </div>
  );
}
