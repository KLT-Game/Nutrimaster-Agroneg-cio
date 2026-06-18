import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const PHASES = [
  { key: "diag", items: ["audit"] },
  { key: "action", items: ["nutrition", "handling", "bio"] },
  { key: "follow", items: ["kpi", "training"] },
] as const;

// Minimal line icons drawn to feel hand-marked, not Lucide-default
const Icon = ({ name }: { name: string }) => {
  const props = {
    width: 28,
    height: 28,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const map: Record<string, React.ReactNode> = {
    audit: (
      <>
        <circle cx="14" cy="14" r="8" />
        <path d="M20 20l6 6" />
      </>
    ),
    nutrition: (
      <>
        <path d="M16 4c4 5 4 9 0 12-4-3-4-7 0-12z" />
        <path d="M16 16v12" />
      </>
    ),
    handling: (
      <>
        <path d="M4 24l6-10 5 6 4-8 9 12" />
        <circle cx="4" cy="24" r="1.5" />
      </>
    ),
    bio: (
      <>
        <path d="M16 4l10 4v8c0 7-5 11-10 12-5-1-10-5-10-12V8l10-4z" />
      </>
    ),
    kpi: (
      <>
        <path d="M5 26h22" />
        <path d="M9 22V14M15 22V8M21 22V18M27 22V12" />
      </>
    ),
    training: (
      <>
        <circle cx="16" cy="10" r="4" />
        <path d="M6 28c2-5 6-7 10-7s8 2 10 7" />
      </>
    ),
  };
  return <svg {...props}>{map[name]}</svg>;
};

export function Services() {
  const { t } = useTranslation();
  return (
    <section
      id="services"
      className="relative px-6 py-28 sm:py-40"
      style={{ backgroundColor: "var(--bone)" }}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="text-xs uppercase tracking-[0.3em]" style={{ color: "var(--sage)" }}>
            — {t("services.eyebrow")}
          </div>
          <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl md:text-6xl" style={{ color: "var(--forest)" }}>
            {t("services.title")}
          </h2>
          <p className="mt-6 text-lg opacity-70">{t("services.sub")}</p>
        </motion.div>

        <div className="mt-16 space-y-16">
          {PHASES.map((phase, pIdx) => (
            <div key={phase.key}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6 flex items-center gap-4"
              >
                <span className="tabular text-xs" style={{ color: "var(--clay)" }}>
                  {String(pIdx + 1).padStart(2, "0")}
                </span>
                <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "var(--forest)" }}>
                  {t(`services.phases.${phase.key}`)}
                </span>
                <span className="h-px flex-1" style={{ backgroundColor: "color-mix(in oklab, var(--forest) 18%, transparent)" }} />
              </motion.div>

              <div className="grid gap-px overflow-hidden md:grid-cols-3" style={{ backgroundColor: "color-mix(in oklab, var(--forest) 12%, transparent)" }}>
                {phase.items.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                    className="group relative p-8 transition-colors duration-300 md:p-10"
                    style={{ backgroundColor: "var(--bone)" }}
                  >
                    <div
                      className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100"
                      style={{ backgroundColor: "var(--forest)" }}
                    />
                    <div className="relative">
                      <div style={{ color: "var(--forest)" }} className="transition-colors duration-500 group-hover:text-bone" >
                        <Icon name={item} />
                      </div>
                      <h3
                        className="mt-6 text-xl leading-tight transition-colors duration-500 group-hover:text-bone"
                        style={{ color: "var(--forest)", fontFamily: "var(--font-display)" }}
                      >
                        {t(`services.items.${item}.t`)}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed opacity-70 transition-colors duration-500 group-hover:text-bone group-hover:opacity-80">
                        {t(`services.items.${item}.d`)}
                      </p>
                    </div>
                  </motion.div>
                ))}
                {/* Fill empty cells to keep grid clean */}
                {phase.items.length < 3 &&
                  [...Array(3 - phase.items.length)].map((_, i) => (
                    <div key={`empty-${i}`} className="hidden md:block" style={{ backgroundColor: "var(--bone)" }} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
