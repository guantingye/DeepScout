import React, { createContext, useContext, useEffect } from "react";

/**
 * The site is English-only. This context is kept as a thin shim so the many
 * `useLanguage()` consumers and `[lang]` accessors across the app keep working
 * without a sweeping rewrite — `lang` is always "en", and setLang/toggle are
 * no-ops.
 */
const VALUE = { lang: "en", setLang: () => {}, toggle: () => {} };
const LanguageContext = createContext(VALUE);

export function LanguageProvider({ children }) {
  useEffect(() => {
    document.documentElement.lang = "en";
  }, []);

  return <LanguageContext.Provider value={VALUE}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
