/**
 * useCalculator.js
 * Encapsulates all calculator logic and state:
 *   - digit/decimal input
 *   - operator chaining
 *   - evaluation
 *   - DEL and RESET
 * Returns the current display value and a handleKey dispatcher.
 */

import { useState, useCallback } from "react";

function calculate(a, b, op) {
  const fa = parseFloat(a);
  const fb = parseFloat(b);
  switch (op) {
    case "+": return fa + fb;
    case "-": return fa - fb;
    case "×": return fa * fb;
    case "/": return fb !== 0 ? fa / fb : "ERR";
    default:  return fb;
  }
}

/** Formats a numeric string with thousands separators on the integer part. */
export function formatDisplay(value) {
  if (!value || value === "ERR") return value || "0";

  const endsWithDot = value.endsWith(".");
  const [intPart, decPart] = value.replace(/\.$/, "").split(".");

  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  if (decPart !== undefined) return `${formattedInt}.${decPart}`;
  if (endsWithDot)           return `${formattedInt}.`;
  return formattedInt;
}

export function useCalculator() {
  const [display,    setDisplay]    = useState("");
  const [firstOp,    setFirstOp]    = useState(null);
  const [operator,   setOperator]   = useState(null);
  const [waitSec,    setWaitSec]    = useState(false);
  const [justEval,   setJustEval]   = useState(false);

  const handleKey = useCallback((value) => {
    // ── RESET 
    if (value === "RESET") {
      setDisplay("");
      setFirstOp(null);
      setOperator(null);
      setWaitSec(false);
      setJustEval(false);
      return;
    }

    // ── DEL 
    if (value === "DEL") {
      if (justEval) {
        setDisplay("");
        setJustEval(false);
        return;
      }
      setDisplay((prev) => prev.slice(0, -1));
      return;
    }

    // ── EQUALS 
    if (value === "=") {
      if (operator && firstOp !== null && display !== "") {
        const result  = calculate(firstOp, display, operator);
        const asStr   = result === "ERR"
          ? "ERR"
          : String(parseFloat(result.toFixed(10)));
        setDisplay(asStr);
        setFirstOp(null);
        setOperator(null);
        setWaitSec(false);
        setJustEval(true);
      }
      return;
    }

    // ── OPERATORS 
    if (["+", "-", "×", "/"].includes(value)) {
      const current = display !== "" ? display : (firstOp !== null ? String(firstOp) : "");
      if (current === "") return;

      if (operator && display !== "" && !waitSec) {
        // Chain: evaluate previous operation first
        const result = calculate(firstOp, current, operator);
        setFirstOp(String(parseFloat(result.toFixed(10))));
      } else {
        setFirstOp(current);
      }

      setDisplay("");
      setOperator(value);
      setWaitSec(true);
      setJustEval(false);
      return;
    }

    // ── DECIMAL 
    if (value === ".") {
      if (justEval) {
        setDisplay("0.");
        setJustEval(false);
        return;
      }
      if (waitSec) {
        setDisplay("0.");
        setWaitSec(false);
        return;
      }
      if (!display.includes(".")) {
        setDisplay((prev) => (prev === "" ? "0." : prev + "."));
      }
      return;
    }

    // ── DIGITS 
    if (justEval) {
      setDisplay(value);
      setJustEval(false);
      setFirstOp(null);
      setOperator(null);
      return;
    }
    if (waitSec) {
      setDisplay(value);
      setWaitSec(false);
      return;
    }
    // Guard against absurdly long numbers
    if (display.replace(/[^0-9]/g, "").length >= 15) return;
    setDisplay((prev) => (prev === "0" ? value : prev + value));
  }, [display, firstOp, operator, waitSec, justEval]);

  // Raw display string (unformatted) — used for formatting in Display component
  const rawDisplay = display || (firstOp !== null ? String(firstOp) : "0");

  return { rawDisplay, handleKey };
}
