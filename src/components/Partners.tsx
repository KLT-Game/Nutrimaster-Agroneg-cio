import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const PARTNERS = [
  {
    key: "anselmo",
    img: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    key: "jonas",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80",
  },
] as const;

export function Partners() {
  const { t } = useTranslation();
  return (
    <section
      id="partners"
      className="relative px-6 py-28 sm:py-40"
      style={{ backgroundColor: "var(--forest)", color: "var(--bone)" }}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7 }}
          className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end"
        >
          <div>
            <div className="text-xs uppercase tracking-[0.3em] opacity-60">— {t("partners.eyebrow")}</div>
            <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl md:text-6xl">{t("partners.title")}</h2>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-8">
          {PARTNERS.map((p, idx) => (
            <motion.article
              key={p.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={t(`partners.${p.key}.name`)}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-40"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--forest) 90%, transparent) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-xs uppercase tracking-[0.25em] opacity-70">
                    {t(`partners.${p.key}.role`)}
                  </div>
                  <h3 className="mt-2 text-2xl sm:text-3xl">{t(`partners.${p.key}.name`)}</h3>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-[auto_1fr] gap-6">
                <div className="tabular text-xs opacity-50">0{idx + 1}</div>
                <div>
                  <div className="text-sm uppercase tracking-[0.15em]" style={{ color: "var(--clay)" }}>
                    {t(`partners.${p.key}.spec`)}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">
                    {t(`partners.${p.key}.bio`)}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
