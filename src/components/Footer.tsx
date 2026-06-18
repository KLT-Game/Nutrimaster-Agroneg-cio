import { useTranslation } from "react-i18next";

export function Footer() {
  const { t, i18n } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer
      className="px-6 py-12"
      style={{ backgroundColor: "var(--forest)", color: "var(--bone)" }}
    >
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <div className="font-display text-xl">
            Nutri<span style={{ color: "var(--clay)" }}>.</span>Master
          </div>
          <div className="mt-2 text-xs uppercase tracking-[0.25em] opacity-60">
            {t("footer.based")}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em] opacity-60">
          <div className="flex items-center gap-2">
            {["pt", "en", "es"].map((l, i) => (
              <button
                key={l}
                onClick={() => {
                  i18n.changeLanguage(l);
                  window.localStorage.setItem("nm-lang", l);
                }}
                style={{
                  opacity: i18n.resolvedLanguage === l ? 1 : 0.4,
                  fontWeight: i18n.resolvedLanguage === l ? 600 : 400,
                }}
              >
                {l}
                {i < 2 && <span className="ml-2 opacity-40">/</span>}
              </button>
            ))}
          </div>
          <span>© {year} Nutri Master · {t("footer.rights")}</span>
        </div>
      </div>
    </footer>
  );
}
