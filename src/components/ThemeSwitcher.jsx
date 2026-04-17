import { useTheme } from "../context/ThemeContext";

const THEME_POSITIONS = { 1: "5px", 2: "29px", 3: "53px" };

export default function ThemeSwitcher() {     
  const { themeId, theme, changeTheme } = useTheme();

  function handleThemeBtnKeyDown(e, n) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      changeTheme(n);
    }
    if (e.key === "ArrowRight") changeTheme(Math.min(3, n + 1));
    if (e.key === "ArrowLeft")  changeTheme(Math.max(1, n - 1));
  }

  return (
    <div className="flex flex-col items-center gap-[4px]">
      {/* Theme number labels */}
      <div
        className="flex justify-around w-[72px] text-[12px] font-bold tracking-widest"
        style={{
          color: theme.themeNumText,
          fontFamily: '"League Spartan", sans-serif',
        }}
        aria-hidden="true"
      >
        <span>1</span>
        <span>2</span>
        <span>3</span>
      </div>

      {/* Sliding track */}
      <div
        role="radiogroup"
        aria-label="Select theme"
        className="relative rounded-full p-[5px]"
        style={{
          backgroundColor: theme.toggleBg,
          width: "72px",
          height: "28px",
          transition: "background-color 0.3s ease",
        }}
      >
        {/* Animated thumb */}
        <div
          aria-hidden="true"
          className="absolute top-[5px] rounded-full pointer-events-none"
          style={{
            backgroundColor: theme.toggleThumb,
            width: "18px",
            height: "18px",
            left: THEME_POSITIONS[themeId],
            transition: "left 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.3s ease",
          }}
        />

        {/* Three invisible, accessible radio buttons overlaid on the track */}
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            role="radio"
            aria-checked={themeId === n}
            aria-label={`Theme ${n}`}
            tabIndex={themeId === n ? 0 : -1}
            onClick={() => changeTheme(n)}
            onKeyDown={(e) => handleThemeBtnKeyDown(e, n)}
            className="absolute top-0 bottom-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
            style={{
              left: n === 1 ? "0" : n === 2 ? "33.3%" : "66.6%",
              width: "33.3%",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  );
}
