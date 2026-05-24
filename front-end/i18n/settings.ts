import homeNs_En from "./locales/en/home.json";
import homeNs_Ar from "./locales/ar/home.json";

export const fallbackLng = "ar";
export const languages = [fallbackLng, "en"];
export const cookieName = "i18next";
export const headerName = "x-i18next-current-language";

export const defaultNS = "homeNs";
export const resources = {
  en: {
    homeNs: homeNs_En,
  },
  ar: {
    homeNs: homeNs_Ar,
  },
};
export const namespaces = ["homeNs"];
