import type { I18nConfig } from "next-i18next/proxy";
import { defaultNS, fallbackLng, languages, namespaces, resources } from "./settings";

const i18nConfig: I18nConfig = {
  supportedLngs: languages,
  fallbackLng,
  defaultNS,
  ns: namespaces,
  hideDefaultLocale: true,
  resources,
};

export default i18nConfig;
