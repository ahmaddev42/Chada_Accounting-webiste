interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

const Logo = ({ variant = "dark", size = "md" }: LogoProps) => {
  const textColor = variant === "light" ? "#ffffff" : "#0f2044";
  const subColor = variant === "light" ? "rgba(255,255,255,0.5)" : "rgba(15,32,68,0.4)";
  const accentColor = "#3b82f6";

  const sizes = {
    sm: { icon: 30, chada: 16, sub: 9.5 },
    md: { icon: 36, chada: 19, sub: 11 },
    lg: { icon: 44, chada: 23, sub: 13 },
  };
  const s = sizes[size];

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, userSelect: "none" }}>
      {/* Icon */}
      <svg width={s.icon} height={s.icon} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
        <rect width="40" height="40" rx="9" fill={accentColor} />
        <path d="M26 14C24.2 12.7 22.2 12 20 12C14.5 12 10 16.5 10 22C10 27.5 14.5 32 20 32C22.2 32 24.2 31.3 26 30"
          stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" />
        <line x1="21" y1="18.5" x2="30" y2="18.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="21" y1="25.5" x2="30" y2="25.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Wordmark */}
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <span style={{
          fontSize: s.chada,
          color: textColor,
          fontWeight: 700,
          letterSpacing: "0.08em",
          lineHeight: 1,
          fontFamily: "Poppins, sans-serif",
        }}>
          CHADA
        </span>
        <span style={{
          fontSize: s.sub,
          color: subColor,
          fontWeight: 500,
          letterSpacing: "0.18em",
          lineHeight: 1,
          fontFamily: "Poppins, sans-serif",
          textTransform: "uppercase",
        }}>
          Accounting
        </span>
      </div>
    </div>
  );
};

export default Logo;
