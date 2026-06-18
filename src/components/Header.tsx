import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { FlagIcon } from "./FlagIcon";

const LANGS = [
  { code: "pt" as const },
  { code: "en" as const },
  { code: "es" as const },
];

export function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const change = (lng: string) => {
    i18n.changeLanguage(lng);
    window.localStorage.setItem("nm-lang", lng);
  };

  const links = [
    ["about", t("nav.about")],
    ["partners", t("nav.partners")],
    ["services", t("nav.services")],
    ["results", t("nav.results")],
    ["contact", t("nav.contact")],
  ] as const;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in oklab, var(--bone) 90%, transparent)",
        borderBottom: "1px solid color-mix(in oklab, var(--forest) 12%, transparent)",
      }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-4 sm:py-5">
        <a href="#top" className="font-display text-xl tracking-tight" style={{ color: "var(--forest)" }}>
          Nutri<span style={{ color: "var(--clay)" }}>.</span>Master
        </a>

        <nav className="hidden justify-center gap-8 lg:flex">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
              style={{ color: "var(--forest)" }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 text-xs uppercase tracking-[0.2em] sm:flex" style={{ color: "var(--forest)" }}>
            {LANGS.map((l, i) => (
              <button
                key={l.code}
                type="button"
                onClick={() => change(l.code)}
                className="flex items-center gap-1 px-1.5 py-1 transition-opacity"
                style={{
                  opacity: i18n.resolvedLanguage === l.code ? 1 : 0.4,
                  fontWeight: i18n.resolvedLanguage === l.code ? 600 : 400,
                }}
                aria-label={l.code}
              >
                <FlagIcon code={l.code} className="h-4 w-6 shrink-0" />
                <span>{l.code}</span>
                {i < LANGS.length - 1 && <span className="ml-1 opacity-30">/</span>}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] transition-transform hover:scale-[1.03] sm:inline-flex"
            style={{ backgroundColor: "var(--forest)", color: "var(--bone)" }}
          >
            {t("nav.contact")}
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden"
            aria-label="menu"
            style={{ color: "var(--forest)" }}
          >
            <div className="space-y-1.5">
              <span className="block h-px w-6 bg-current" />
              <span className="block h-px w-6 bg-current" />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="border-t lg:hidden"
          style={{
            backgroundColor: "var(--bone)",
            borderColor: "color-mix(in oklab, var(--forest) 12%, transparent)",
          }}
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.2em]"
                style={{ color: "var(--forest)" }}
              >
                {label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => change(l.code)}
                  className="flex items-center gap-1 text-xs uppercase tracking-[0.2em]"
                  style={{
                    opacity: i18n.resolvedLanguage === l.code ? 1 : 0.45,
                    color: "var(--forest)",
                  }}
                >
                  <FlagIcon code={l.code} className="h-4 w-6 shrink-0" />
                  <span>{l.code}</span>
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
