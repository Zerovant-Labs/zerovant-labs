"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "zerovant-theme";

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (next: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const THEME_INIT_SCRIPT = `(() => {
  try {
    const saved = window.localStorage.getItem("${STORAGE_KEY}");
    const pref = saved === "light" || saved === "dark" || saved === "system" ? saved : "light";
    const resolved = pref === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : pref;
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.classList.toggle("dark", resolved === "dark");
  } catch {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();`;

function resolvePreference(pref: ThemePreference): ResolvedTheme {
  if (pref === "light" || pref === "dark") return pref;
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
}

function applyDomTheme(resolved: ResolvedTheme, disableTransitions = false) {
  let cleanupStyle: HTMLStyleElement | null = null;
  if (disableTransitions) {
    cleanupStyle = document.createElement("style");
    cleanupStyle.textContent =
      "*, *::before, *::after { -webkit-transition: none !important; -moz-transition: none !important; transition: none !important; }";
    document.head.appendChild(cleanupStyle);
  }

  document.documentElement.setAttribute("data-theme", resolved);
  document.documentElement.classList.toggle("dark", resolved === "dark");

  if (cleanupStyle) {
    // Force a single synchronous style recalc before restoring hover/motion transitions.
    void window.getComputedStyle(document.body).backgroundColor;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        cleanupStyle?.remove();
      });
    });
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("light");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initial: ThemePreference =
        saved === "light" || saved === "dark" || saved === "system"
          ? saved
          : "light";
      setPreferenceState(initial);
      const resolved = resolvePreference(initial);
      setResolvedTheme(resolved);
      applyDomTheme(resolved);
    } catch {
      applyDomTheme("light");
    }
  }, []);

  useEffect(() => {
    if (preference !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const nextResolved = media.matches ? "dark" : "light";
      setResolvedTheme(nextResolved);
      applyDomTheme(nextResolved);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [preference]);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    const nextResolved = resolvePreference(next);
    setResolvedTheme(nextResolved);
    applyDomTheme(nextResolved, true);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }
  }, []);

  return (
    <ThemeContext.Provider
      value={{ preference, resolvedTheme, setPreference }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
