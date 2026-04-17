import { useTheme } from "../context/ThemeContext";
import { useCalculator } from "../hooks/useCalculator";
import { useKeyboard } from "../hooks/useKeyboard";
import Header from "./Header";
import Display from "./Display";
import Keypad from "./Keypad";

export default function CalculatorApp() {
  const { theme } = useTheme();
  const { rawDisplay, handleKey } = useCalculator();

  // Attach physical keyboard support
  useKeyboard(handleKey);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-8"
      style={{
        backgroundColor: theme.bg,
        transition: "background-color 0.3s ease",
      }}
    >
      <main
        className="w-full max-w-[540px]"
        aria-label="Calculator"
      >
        <Header />
        <Display rawValue={rawDisplay} />
        <Keypad onKeyPress={handleKey} />
      </main>
    </div>
  );
}
