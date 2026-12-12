"use client";
import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
const ThemeContext = createContext({
  theme: "light",
  toggle: () => {},
});
const listeners = new Set();
function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function getSnapshot() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "light");
  const toggle = useCallback(() => {
    const next = getSnapshot() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
    listeners.forEach((l) => l());
  }, []);
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>;
}
export const useTheme = () => useContext(ThemeContext);
