type FlagCode = "pt" | "en" | "es";

export function FlagIcon({ code, className = "" }: { code: FlagCode; className?: string }) {
  if (code === "pt") {
    return (
      <svg viewBox="0 0 36 24" className={className} aria-hidden="true" focusable="false">
        <rect width="36" height="24" rx="2" fill="#229E45" />
        <path d="M18 3.4 32 12 18 20.6 4 12 18 3.4Z" fill="#F8D847" />
        <circle cx="18" cy="12" r="5.2" fill="#243A86" />
        <path d="M13.1 10.9c3.6-.7 6.7-.1 9.8 2" stroke="#fff" strokeWidth="1.2" fill="none" />
      </svg>
    );
  }

  if (code === "en") {
    return (
      <svg viewBox="0 0 36 24" className={className} aria-hidden="true" focusable="false">
        <rect width="36" height="24" rx="2" fill="#fff" />
        {[0, 2, 4, 6, 8, 10].map((i) => (
          <rect key={i} y={(i * 24) / 13} width="36" height={24 / 13} fill="#B22234" />
        ))}
        <rect width="15.6" height="12.9" fill="#3C3B6E" rx="1" />
        {[2.6, 5.2, 7.8, 10.4, 13].map((x) =>
          [2.2, 5.1, 8].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.55" fill="#fff" />),
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 24" className={className} aria-hidden="true" focusable="false">
      <rect width="36" height="24" rx="2" fill="#AA151B" />
      <rect y="6" width="36" height="12" fill="#F1BF00" />
      <rect x="9" y="9" width="4" height="5" rx="0.7" fill="#AA151B" opacity="0.9" />
    </svg>
  );
}