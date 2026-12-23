import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { english } from "./en";

const resources = {
  en: {
    translation: english,
  },
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

const languageLoaders = {
  bn: () => import("./bn").then((m) => m.bengali),
  ar: () => import("./ar").then((m) => m.arabic),
  es: () => import("./es").then((m) => m.spain),
  hi: () => import("./hi").then((m) => m.hindi),
};

export const loadLanguage = async (lng) => {
  if (lng === "en" || !languageLoaders[lng]) {
    return i18n.changeLanguage(lng);
  }
  if (!i18n.hasResourceBundle(lng, "translation")) {
    const translation = await languageLoaders[lng]();
    i18n.addResourceBundle(lng, "translation", translation, true, true);
  }
  return i18n.changeLanguage(lng);
};

export default i18n;
