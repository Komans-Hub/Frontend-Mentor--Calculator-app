import { ThemeProvider } from "./context/ThemeContext";
import CalculatorApp from "./components/CalculatorApp";

export default function App() {
  return (
    <ThemeProvider>
      <CalculatorApp />
    </ThemeProvider>
  );
}
