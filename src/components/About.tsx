import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export function About() {
  const { t } = useTranslation();
  const pillars = ["one", "two", "three"] as const;

  return (
    <section
      id="about"
      className="relative px-6 py-28 sm:py-40"
      style={{ backgroundColor: "var(--bone)" }}
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-xs uppercase tracking-[0.3em]" style={{ color: "var(--sage)" }}>
            — {t("about.eyebrow")}
          </div>
          <h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl md:text-6xl" style={{ color: "var(--forest)" }}>
            {t("about.title")}
          </h2>

          <div className="mt-10 overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1545468258-576dbac5faa9?auto=format&fit=crop&w=1100&q=80"
              alt={t("about.imageAlt")}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <p className="text-lg leading-relaxed" style={{ color: "var(--charcoal)" }}>
            {t("about.body")}
          </p>

          <div className="mt-14 grid gap-px overflow-hidden rounded-sm" style={{ backgroundColor: "color-mix(in oklab, var(--forest) 12%, transparent)" }}>
            {pillars.map((p, i) => (
              <motion.div
                key={p}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
                className="grid grid-cols-[auto_1fr] gap-6 p-6"
                style={{ backgroundColor: "var(--bone)" }}
              >
                <div className="tabular text-sm" style={{ color: "var(--clay)" }}>
                  0{i + 1}
                </div>
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.15em]" style={{ color: "var(--forest)" }}>
                    {t(`about.pillars.${p}.t`)}
                  </div>
                  <div className="mt-1 text-sm opacity-70">{t(`about.pillars.${p}.d`)}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
