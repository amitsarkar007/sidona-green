import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemePref = "light" | "dark" | "system";
const KEY = "sg-theme";
const Ctx = createContext<{ pref: ThemePref; setPref: (p: ThemePref) => void }>({ pref: "system", setPref: () => {} });

function apply(pref: ThemePref) {
  const dark = pref === "dark" || (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0e1520" : "#fbf6ee");
}

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // Server and first client render always use "system"; the inline script in index.html has already set the class.
  const [pref, setPrefState] = useState<ThemePref>("system");
  useEffect(() => {
    const saved = localStorage.getItem(KEY) as ThemePref | null;
    if (saved === "light" || saved === "dark" || saved === "system") setPrefState(saved);
  }, []);
  useEffect(() => {
    apply(pref);
    if (pref !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => apply("system");
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [pref]);
  const setPref = useCallback((p: ThemePref) => {
    setPrefState(p);
    try { localStorage.setItem(KEY, p); } catch { /* storage unavailable */ }
  }, []);
  return <Ctx.Provider value={{ pref, setPref }}>{children}</Ctx.Provider>;
};
export const useTheme = () => useContext(Ctx);
