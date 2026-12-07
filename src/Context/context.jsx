import { createContext, useState, useEffect, useContext } from "react";
import en from "../Translations/en.json";
import ar from "../Translations/ar.json";

const translations = { en, ar };

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(
    () => localStorage.getItem("fixit-lang") || "en",
  );
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("fixit-lang", lang);
  }, [lang]);
  const t = (key) => translations[lang][key] ?? key;
  const toggleLang = () =>
    setLang((current) => (current === "en" ? "ar" : "en"));
  return (
    <LanguageContext.Provider value={{ lang, setLang, t ,toggleLang}}>
      {children}
    </LanguageContext.Provider>
  );
};
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
