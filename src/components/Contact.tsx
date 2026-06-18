import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const CONTACTS = [
  { key: "whatsapp", href: "https://wa.me/5566900000000", label: "+55 66 9XXXX-XXXX" },
  { key: "email", href: "mailto:contato@nutrimaster.com.br", label: "contato@nutrimaster.com.br" },
  { key: "instagram", href: "https://instagram.com/nutrimaster.mt", label: "@nutrimaster.mt" },
] as const;

export function Contact() {
  const { t } = useTranslation();
  return (
    <section
      id="contact"
      className="relative px-6 py-28 sm:py-40"
      style={{ backgroundColor: "var(--bone)" }}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <div className="text-xs uppercase tracking-[0.3em]" style={{ color: "var(--sage)" }}>
            — {t("contact.eyebrow")}
          </div>
          <h2 className="mt-5 text-5xl leading-[1.02] sm:text-6xl md:text-7xl" style={{ color: "var(--forest)" }}>
            {t("contact.title")}
          </h2>
          <p className="mt-6 text-lg opacity-70">{t("contact.sub")}</p>
        </motion.div>

        <div className="mt-16 grid gap-px overflow-hidden border md:grid-cols-3" style={{ borderColor: "color-mix(in oklab, var(--forest) 18%, transparent)", backgroundColor: "color-mix(in oklab, var(--forest) 12%, transparent)" }}>
          {CONTACTS.map((c, i) => (
            <motion.a
              key={c.key}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden p-10 transition-colors duration-500"
              style={{ backgroundColor: "var(--bone)" }}
            >
              <div
                className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                style={{ backgroundColor: "var(--forest)" }}
              />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.25em] transition-colors duration-500 group-hover:text-bone" style={{ color: "var(--clay)" }}>
                  {t(`contact.${c.key}`)}
                </div>
                <div
                  className="mt-3 text-xl transition-colors duration-500 group-hover:text-bone"
                  style={{ color: "var(--forest)", fontFamily: "var(--font-display)" }}
                >
                  {c.label}
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.25em] transition-colors duration-500 group-hover:text-bone" style={{ color: "var(--forest)" }}>
                  <span>→</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
