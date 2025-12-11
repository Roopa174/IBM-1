import React, { createContext, useContext, useEffect, useState } from "react";
import { SUPPORTED_LANGS } from "../i18n.js";



const LanguageContext = createContext({
  lang: "en",
  setLang: () => {}
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const saved = localStorage.getItem("stockpro-lang");
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("stockpro-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
