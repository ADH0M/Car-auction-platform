import { useTranslation } from "react-i18next";

const ChangeLang = () => {
  const { t, i18n } = useTranslation();
  const lngs = { en: { nm: "English" }, ar: { nm: "Arabic" } };
  return (
    <div>
      <div>
        {(Object.keys(lngs) as (keyof typeof lngs)[]).map((lng) => {
          return (
            <button
              key={lng}
              onClick={() => {
                i18n.changeLanguage(lng);
              }}
              disabled={i18n.resolvedLanguage === lng}
            >
              {lngs[lng].nm}
            </button>
          );
        })}
      </div>

      {t("description", { ns: "homeNs" })}
      <div></div>
      {t("welcome", { ns: "homeNs" })}
    </div>
  );
};

export default ChangeLang;
