import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FlagIcon } from "./FlagIcon";

const STORAGE_KEY = "nm-gate-passed";
const LANG_KEY = "nm-lang";

const LANGS = [
  { code: "pt" as const, label: "Português", country: "Brasil" },
  { code: "en" as const, label: "English", country: "United States" },
  { code: "es" as const, label: "Español", country: "España" },
];

const TAGLINES: Record<string, string> = {
  pt: "Suinocultura técnica de alto nível",
  en: "High-level swine production consulting",
  es: "Porcicultura técnica de alto nivel",
};

const CHOOSE: Record<string, string> = {
  pt: "Escolha seu idioma",
  en: "Choose your language",
  es: "Elija su idioma",
};

export function LanguageGate() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored && ["pt", "en", "es"].includes(stored)) {
      i18n.changeLanguage(stored);
    }
    const passed = window.localStorage.getItem(STORAGE_KEY);
    if (!passed) setOpen(true);
  }, [i18n]);

  const choose = (lng: "pt" | "en" | "es") => {
    setOpen(false); // fecha a tela PRIMEIRO, independente do resto

    try {
      i18n.changeLanguage(lng);
    } catch (err) {
      console.error("[LanguageGate] changeLanguage error:", err);
    }

    try {
      window.localStorage.setItem(LANG_KEY, lng);
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch (err) {
      console.error("[LanguageGate] storage error:", err);
    }
  };

  if (!mounted || !open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden animate-in fade-in duration-500"
      style={{ backgroundColor: "var(--forest)", color: "var(--bone)" }}
      role="dialog"
      aria-modal="true"
    >
      {/* Continuous flowing animation */}
      <FlowingBackdrop />

      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <div className="font-display text-4xl tracking-tight sm:text-5xl">
          Nutri<span style={{ color: "var(--clay)" }}>.</span>Master
        </div>
        <p className="mt-3 text-sm uppercase tracking-[0.25em] opacity-70">
          {TAGLINES[i18n.resolvedLanguage ?? "pt"] ?? TAGLINES.pt}
        </p>

        <div className="mt-12 w-full">
          <div className="mb-6 text-xs uppercase tracking-[0.3em] opacity-60">
            {CHOOSE[i18n.resolvedLanguage ?? "pt"] ?? CHOOSE.pt}
          </div>
          <div className="relative z-30 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => choose(l.code)}
                className="group relative z-30 flex flex-col items-center gap-3 overflow-hidden border px-6 py-6 transition-all hover:-translate-y-1 active:scale-[0.97]"
                style={{
                  borderColor: "color-mix(in oklab, var(--bone) 25%, transparent)",
                  backgroundColor: "color-mix(in oklab, var(--bone) 4%, transparent)",
                }}
              >
                <FlagIcon code={l.code} className="h-12 w-[72px] shrink-0 shadow-sm" />
                <span className="text-sm font-medium uppercase tracking-[0.2em]">
                  {l.label}
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] opacity-50">
                  {l.country}
                </span>
                <span
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-400 group-hover:scale-x-100"
                  style={{ backgroundColor: "var(--clay)" }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowingBackdrop() {
  // Continuous, never-stopping animation: drifting topo waves + slow orbiting glow.
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Soft orbiting glow */}
      <motion.div
        className="absolute -left-1/4 top-1/3 h-[60vmax] w-[60vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--clay) 35%, transparent) 0%, transparent 60%)",
          filter: "blur(40px)",
        }}
        animate={{ x: ["0%", "30%", "0%"], y: ["0%", "-15%", "0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 bottom-0 h-[55vmax] w-[55vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--bone) 18%, transparent) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
        animate={{ x: ["0%", "-20%", "0%"], y: ["0%", "10%", "0%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Drifting topo lines */}
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ color: "var(--bone)", opacity: 0.22 }}
        aria-hidden
      >
        <g fill="none" stroke="currentColor" strokeWidth="0.6" className="pointer-events-none">
          {[...Array(14)].map((_, i) => {
            const r = 40 + i * 32;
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
                  values={`${r};${r + 8};${r}`}
                  dur={`${6 + i * 0.2}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="ry"
                  values={`${r * 0.55};${r * 0.55 + 6};${r * 0.55}`}
                  dur={`${6 + i * 0.2}s`}
                  repeatCount="indefinite"
                />
                <animateTransform
                  attributeName="transform"
                  attributeType="XML"
                  type="rotate"
                  from="0 400 300"
                  to="360 400 300"
                  dur={`${80 + i * 4}s`}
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
