import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { TopoLines } from "./TopoLines";

const STATS = [
  { key: "years", value: 15, suffix: "+" },
  { key: "farms", value: 80, suffix: "+" },
  { key: "sows", value: 120, suffix: "k" },
  { key: "fcr", value: 18, suffix: "%" },
] as const;

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration: 1.8, ease: [0.2, 0.8, 0.2, 1] });
    return () => controls.stop();
  }, [inView, to, mv]);

  return (
    <span ref={ref} className="tabular">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export function Stats() {
  const { t } = useTranslation();
  return (
    <section
      id="results"
      className="relative overflow-hidden px-6 py-28 sm:py-40"
      style={{ backgroundColor: "var(--forest)", color: "var(--bone)" }}
    >
      <div className="absolute inset-0" style={{ color: "var(--sage)" }}>
        <TopoLines opacity={0.4} />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="text-xs uppercase tracking-[0.3em] opacity-60">— {t("stats.eyebrow")}</div>
          <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl md:text-6xl">{t("stats.title")}</h2>
        </motion.div>

        <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="border-t pt-6"
              style={{ borderColor: "color-mix(in oklab, var(--bone) 25%, transparent)" }}
            >
              <div className="text-5xl font-light leading-none sm:text-6xl md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-4 text-sm uppercase tracking-[0.2em] opacity-70">
                {t(`stats.items.${s.key}`)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
