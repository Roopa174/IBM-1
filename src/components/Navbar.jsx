import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../context/LanguageContext";
import Logo from "../components/Logo";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { lang, setLang } = useLanguage();

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
    setLang(lng);
  };

  return (
    <header className="w-full border-b border-slate-800 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">

        {/* LEFT — LOGO */}
        <Link to="/" className="flex items-center">
          <Logo />
        </Link>

        {/* CENTER — NAV LINKS */}
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <Link to="/features" className="hover:text-emerald-400">
            {t("nav.features")}
          </Link>

          <Link to="/pricing" className="hover:text-emerald-400">
            {t("nav.pricing")}
          </Link>

          <Link to="/learn" className="hover:text-emerald-400">
            {t("nav.learn")}
          </Link>

          <Link to="/support" className="hover:text-emerald-400">
            {t("nav.support")}
          </Link>
        </div>

        {/* RIGHT — LANGUAGE + AUTH */}
        <div className="flex items-center gap-4">

          {/* LANGUAGE SWITCHER */}
          <div className="flex items-center gap-1 text-xs text-slate-300 border border-slate-700 px-2 py-1 rounded-full">
            <button
              onClick={() => changeLang("en")}
              className={`px-2 py-0.5 rounded-full hover:text-emerald-400 ${
                lang === "en" ? "text-emerald-400 font-semibold" : ""
              }`}
            >
              EN
            </button>

            <button
              onClick={() => changeLang("ta")}
              className={`px-2 py-0.5 rounded-full hover:text-emerald-400 ${
                lang === "ta" ? "text-emerald-400 font-semibold" : ""
              }`}
            >
              தமிழ்
            </button>

            <button
              onClick={() => changeLang("hi")}
              className={`px-2 py-0.5 rounded-full hover:text-emerald-400 ${
                lang === "hi" ? "text-emerald-400 font-semibold" : ""
              }`}
            >
              हिन्दी
            </button>
          </div>

          {/* LOGIN LINK */}
          <Link
            to="/login"
            className="hidden md:block text-sm text-slate-300 hover:text-emerald-400"
          >
            {t("nav.login")}
          </Link>

          {/* SIGNUP BUTTON */}
          <Link
            to="/signup"
            className="rounded-full bg-emerald-600 px-4 py-2 text-xs md:text-sm font-semibold text-white hover:bg-emerald-700"
          >
            {t("nav.signup")}
          </Link>
        </div>
      </nav>
    </header>
  );
}
