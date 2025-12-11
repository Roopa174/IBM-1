import { useLanguage } from "../context/LanguageContext";
import { useTranslation } from "react-i18next";
import Logo from "../components/Logo";

export default function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="border-t border-slate-800 bg-bg/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
        </div>
        <p className="text-xs text-slate-500">
          © {year} StockPro. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
