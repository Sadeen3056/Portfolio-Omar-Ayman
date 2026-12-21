import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AR } from "./i18n/ar";

export type Lang = "en" | "ar";
interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Translate one string (returns the English text when there is no Arabic entry). */
  tr: (s: string) => string;
  /** Translate every string inside an object / array (data from siteData). */
  T: <X>(v: X) => X;
}

const deep = (v: unknown, tr: (s: string) => string): unknown => {
  if (typeof v === "string") return tr(v);
  if (Array.isArray(v)) return v.map((x) => deep(x, tr));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, deep(x, tr)]));
  return v;
};

const LangCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, tr: (s) => s, T: (v) => v });

function initial(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") return saved;
  } catch { /* storage unavailable */ }
  return "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    const h = document.documentElement;
    h.lang = lang;
    h.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const value = useMemo<Ctx>(() => {
    const tr = (s: string) => (lang === "ar" ? AR[s] ?? s : s);
    return { lang, setLang, tr, T: <X,>(v: X) => (lang === "ar" ? (deep(v, tr) as X) : v) };
  }, [lang, setLang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
