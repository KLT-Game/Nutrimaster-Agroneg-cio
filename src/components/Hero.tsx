import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

export function Hero() {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      style={{ backgroundColor: "var(--forest)", color: "var(--bone)" }}
    >
      {/* Bg image */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1651592279311-120424784c06?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in oklab, var(--forest) 70%, transparent) 0%, color-mix(in oklab, var(--forest) 95%, transparent) 100%)",
          }}
        />
      </motion.div>

      {/* Continuous motion layer */}
      <ContinuousMotif />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-20 pt-32 sm:pb-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-xs uppercase tracking-[0.3em]"
          style={{ color: "color-mix(in oklab, var(--bone) 75%, transparent)" }}
        >
          — {t("hero.eyebrow")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-6 max-w-5xl whitespace-pre-line text-5xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
        >
          {t("hero.title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl text-base leading-relaxed sm:text-lg"
          style={{ color: "color-mix(in oklab, var(--bone) 80%, transparent)" }}
        >
          {t("hero.sub")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm uppercase tracking-[0.2em] transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: "var(--clay)", color: "var(--bone)" }}
          >
            {t("hero.cta")}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#about" className="text-xs uppercase tracking-[0.25em] opacity-70 hover:opacity-100">
            {t("hero.scroll")} ↓
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/**
 * Continuous, always-running motion layer — drifting topographic
 * waves + an orbiting clay glow. Never stops.
 */
function ContinuousMotif() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -right-[20%] top-[10%] h-[70vmax] w-[70vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--clay) 30%, transparent) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
        animate={{ x: ["0%", "-15%", "0%"], y: ["0%", "10%", "0%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-[15%] bottom-[-10%] h-[55vmax] w-[55vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--sage) 35%, transparent) 0%, transparent 65%)",
          filter: "blur(80px)",
        }}
        animate={{ x: ["0%", "20%", "0%"], y: ["0%", "-12%", "0%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ color: "var(--bone)", opacity: 0.18 }}
        aria-hidden
      >
        <g fill="none" stroke="currentColor" strokeWidth="0.6">
          {[...Array(12)].map((_, i) => {
            const r = 60 + i * 38;
            return (
              <ellipse
                key={i}
                cx="400"
                cy="300"
                rx={r}
                ry={r * 0.55}
              >
                <animate
                  attributeName="rx"
                  values={`${r};${r + 12};${r}`}
                  dur={`${7 + i * 0.25}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="ry"
                  values={`${r * 0.55};${r * 0.55 + 8};${r * 0.55}`}
                  dur={`${7 + i * 0.25}s`}
                  repeatCount="indefinite"
                />
                <animateTransform
                  attributeName="transform"
                  attributeType="XML"
                  type="rotate"
                  from="0 400 300"
                  to="360 400 300"
                  dur={`${90 + i * 5}s`}
                  repeatCount="indefinite"
                />
              </ellipse>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
