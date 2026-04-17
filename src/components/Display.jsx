import { useTheme } from "../context/ThemeContext";
import { formatDisplay } from "../hooks/useCalculator";

function getDisplayFontSize(formattedValue) {
  const len = formattedValue.length;
  if (len > 16) return "text-[18px] sm:text-[22px]";
  if (len > 11) return "text-[24px] sm:text-[30px]";
  return "text-[40px] sm:text-[48px]";
}

export default function Display({ rawValue }) {
  const { theme } = useTheme();
  const formatted = formatDisplay(rawValue);
  const fontSizeClass = getDisplayFontSize(formatted);

  return (
    <div
      className="rounded-[10px] px-6 py-5 mb-6 flex items-end justify-end min-h-[88px] overflow-hidden"
      style={{
        backgroundColor: theme.screenBg,
        transition: "background-color 0.3s ease",
      }}
      role="status"
      aria-live="polite"
      aria-label={`Display: ${formatted}`}
    >
      <span
        className={`font-bold leading-none tracking-tight break-all text-right ${fontSizeClass}`}
        style={{
          color: theme.displayText,
          fontFamily: '"League Spartan", sans-serif',
          wordBreak: "break-all",
          transition: "color 0.3s ease, font-size 0.1s ease",
        }}
      >
        {formatted}
      </span>
    </div>
  );
}
