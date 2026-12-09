/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { en } from "./translations/en";
import { de } from "./translations/de";

const LangContext = createContext();
const translations = { en, de };

export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");
  const t = translations[lang];

  // keep <html lang>, the tab title and the meta description in step with the toggle
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
