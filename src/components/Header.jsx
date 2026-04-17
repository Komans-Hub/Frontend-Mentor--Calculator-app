import { useTheme } from "../context/ThemeContext";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Header() {
  const { theme } = useTheme();

  return (
    <header className="flex items-end justify-between mb-6">
      {/* Brand */}
      <h1
        className="text-[32px] font-bold leading-none tracking-tight"
        style={{
          color: theme.titleText,
          fontFamily: '"League Spartan", sans-serif',
          transition: "color 0.3s ease",
        }}
      >
        calc
      </h1>

      {/* Theme controls */}
      <div className="flex items-end gap-3">
        <span
          className="text-[12px] font-bold tracking-widest uppercase mb-[10px]"
          style={{
            color: theme.titleText,
            fontFamily: '"League Spartan", sans-serif',
            opacity: 0.7,
            transition: "color 0.3s ease",
          }}
        >
          theme
        </span>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
