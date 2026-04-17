import { createContext, useContext, useState } from "react";
import { THEMES } from "../themes";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    const saved = localStorage.getItem("calc-theme");
    return saved ? Number(saved) : 1;
  });

  const theme = THEMES[themeId];

  function changeTheme(id) {
    setThemeId(id);
    localStorage.setItem("calc-theme", id);
  }

  return (
    <ThemeContext.Provider value={{ themeId, theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
