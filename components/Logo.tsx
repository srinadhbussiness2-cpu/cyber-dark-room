type Props = { variant?: "horizontal" | "stacked" | "icon"; onDark?: boolean; className?: string };

/** Original wordmark + shield mark (dark theme). Replace with the final logo when approved. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="CyberDarkRoom logo mark">
      <path d="M20 3 6 8.5v10.2c0 9 5.8 16.2 14 18.8 8.2-2.6 14-9.8 14-18.8V8.5L20 3Z" fill="#05090c" stroke="#00ff9c" strokeWidth="1.6" />
      <path d="M12 18.5h16M12 22.5h16" stroke="#00ff9c" strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="20" cy="20.5" r="5.2" fill="none" stroke="#ff2a4d" strokeWidth="1.8" />
      <circle cx="20" cy="20.5" r="1.8" fill="#ff2a4d" />
    </svg>
  );
}

export function Logo({ variant = "horizontal", className = "" }: Props) {
  if (variant === "icon") return <LogoMark className={className || "h-8 w-8"} />;
  const stacked = variant === "stacked";
  return (
    <span className={`inline-flex ${stacked ? "flex-col items-center gap-1.5" : "items-center gap-2.5"} ${className}`}>
      <LogoMark className={stacked ? "h-10 w-10" : "h-8 w-8"} />
      <span className="font-mono text-lg font-extrabold uppercase tracking-tight text-[#eafff5]">
        Cyber<span className="text-blood">Dark</span><span className="text-brand">Room</span>
      </span>
    </span>
  );
}
