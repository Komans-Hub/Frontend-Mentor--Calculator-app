import { useTheme } from "../context/ThemeContext";
import { KEYPAD_KEYS } from "../themes";
import Button from "./Button";

export default function Keypad({ onKeyPress }) {
  const { theme } = useTheme();

  return (
    <div
      role="grid"
      aria-label="Calculator keypad"
      className="grid grid-cols-4 gap-3 rounded-[10px] p-6"
      style={{
        backgroundColor: theme.keypadBg,
        transition: "background-color 0.3s ease",
      }}
    >
      {KEYPAD_KEYS.map((key) => (
        <Button
          key={key.value}
          value={key.value}
          onClick={onKeyPress}
          variant={key.variant}
          wide={key.wide}
        />
      ))}
    </div>
  );
}
