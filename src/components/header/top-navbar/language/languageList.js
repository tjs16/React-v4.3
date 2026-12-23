import usFlag from "./assets/us.svg";
import arabicFlag from "./assets/arabic-flag-svg.svg";
import spain from "./assets/spain.png";
import bangladesh from "./assets/bangladesh.png";

// Flag + country code per language code, kept locally since the backend's
// config response has no flag asset of its own (QA HS-RW-015/018: extend
// here when the backend starts offering a code without an entry below).
const LANGUAGE_DISPLAY_BY_CODE = {
  en: { countryCode: "US", countryFlag: usFlag.src },
  ar: { countryCode: "SA", countryFlag: arabicFlag.src },
  bn: { countryCode: "BN", countryFlag: bangladesh.src },
  es: { countryCode: "es", countryFlag: spain.src },
};

// Fallback only, used before the backend's config response has loaded.
export const languageList = [
  {
    languageName: "English",
    languageCode: "en",
    countryCode: "US",
    countryFlag: usFlag.src,
  },
];

// Builds the switchable language list from the backend's admin-managed
// `sys_language` config, so the switcher follows whichever languages the
// admin has configured instead of a hardcoded list (QA HS-RW-015/018).
export const buildLanguageList = (sysLanguages) => {
  if (!Array.isArray(sysLanguages) || !sysLanguages.length) {
    return languageList;
  }
  return sysLanguages.map((lang) => ({
    languageName: lang?.value || lang?.key,
    languageCode: lang?.key,
    ...(LANGUAGE_DISPLAY_BY_CODE[lang?.key] || {
      countryCode: lang?.key?.toUpperCase?.() || "",
      countryFlag: usFlag.src,
    }),
  }));
};
