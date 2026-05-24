import LanguageSwitcher from "@/components/ui/LangSwitcher";
import { getT } from "next-i18next/server";

export default async function Home() {
  const { t } = await getT("homeNs");

  return (
    <main className=" px-10 m-10 bg-background ">
      <LanguageSwitcher />
      <h1>{t("description")}</h1>
    </main>
  );
}

export async function generateMetadata() {
  const { t } = await getT("homeNs");

  return {
    title: t("description"),
  };
}
