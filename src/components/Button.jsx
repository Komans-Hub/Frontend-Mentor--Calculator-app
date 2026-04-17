import { useTheme } from "../context/ThemeContext";
export default function Button({ value, label, onClick, variant = "standard", wide = false }) {
  const { theme } = useTheme();

  // Resolve the correct color tokens for this variant
  const variantStyles = {
    standard: {
      background: theme.keyBg,
      boxShadow: `0 4px 0 ${theme.keyShadow}`,
      color: theme.keyText,
    },
    secondary: {
      background: theme.secBg,
      boxShadow: `0 4px 0 ${theme.secShadow}`,
      color: theme.secText,
    },
    primary: {
      background: theme.primBg,
      boxShadow: `0 4px 0 ${theme.primShadow}`,
      color: theme.primText,
    },
  };

  function handleClick() {
    onClick(value);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick(value);
    }
  }

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={label || value}
      style={{
        ...variantStyles[variant],
        gridColumn: wide ? "span 2" : "span 1",
        fontFamily: '"League Spartan", sans-serif',
        fontWeight: 700,
        transition: "filter 0.08s ease",
      }}
      className={[
        "relative rounded-[6px] py-[14px] px-2 cursor-pointer select-none",
        "leading-none tracking-tight outline-none",
        "focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-2",
        "hover:brightness-110 active:translate-y-[3px] active:shadow-none",
        wide ? "text-[20px]" : "text-[28px]",
      ].join(" ")}
    >
      {label || value}
    </button>
  );
}
