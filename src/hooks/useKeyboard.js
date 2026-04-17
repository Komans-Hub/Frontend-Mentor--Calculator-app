/**
 * useKeyboard.js
 * Attaches a global keydown listener and maps physical keyboard keys
 * to calculator values via KEYBOARD_MAP from themes.js.
 * Ignores events originating from focusable UI elements (buttons, inputs)
 * so the theme switcher and keypad buttons aren't double-fired.
 */

import { useEffect } from "react";
import { KEYBOARD_MAP } from "../themes";

export function useKeyboard(handleKey) {
  useEffect(() => {
    function onKeyDown(e) {
      // Let button clicks handle themselves natively
      if (e.target.tagName === "BUTTON") return;

      const mapped = KEYBOARD_MAP[e.key];
      if (mapped) {
        e.preventDefault();
        handleKey(mapped);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);
}
