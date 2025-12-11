import { useTranslation } from "react-i18next";

export default function Features() {
  const { t } = useTranslation();

  const coreFeatures = [
    {
      title: t("features.core.marketOverview"),
      desc: t("features.core.marketOverview_desc")
    },
    {
      title: t("features.core.marketDepth"),
      desc: t("features.core.marketDepth_desc")
    },
    {
      title: t("features.core.globalTracking"),
      desc: t("features.core.globalTracking_desc")
    },
    {
      title: t("features.core.foOverview"),
      desc: t("features.core.foOverview_desc")
    },
    {
      title: t("features.core.advancedCharting"),
      desc: t("features.core.advancedCharting_desc")
    },
    {
      title: t("features.core.alerts"),
      desc: t("features.core.alerts_desc")
    },
    {
      title: t("features.core.basket"),
      desc: t("features.core.basket_desc")
    },
    {
      title: t("features.core.strategyBuilder"),
      desc: t("features.core.strategyBuilder_desc")
    },
    {
      title: t("features.core.portfolioHealth"),
      desc: t("features.core.portfolioHealth_desc")
    },
    {
      title: t("features.core.paperTrading"),
      desc: t("features.core.paperTrading_desc")
    },
    {
      title: t("features.core.patternRecognition"),
      desc: t("features.core.patternRecognition_desc")
    },
    {
      title: t("features.core.multiLanguage"),
      desc: t("features.core.multiLanguage_desc")
    }
  ];

  return (
    <div className="space-y-10">
      
      {/* HERO */}
      <section className="reveal">
        <h1 className="text-2xl font-semibold">{t("features.title")}</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          {t("features.subtitle")}
        </p>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="grid gap-4 md:grid-cols-3 reveal">
        {coreFeatures.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-xs"
          >
            <h2 className="text-sm font-semibold">{f.title}</h2>
            <p className="mt-2 text-slate-300">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* TRADING WORKSPACE */}
      <section className="grid gap-6 md:grid-cols-2 reveal">
        <div className="space-y-3 text-xs md:text-sm">
          <h2 className="text-sm font-semibold">{t("features.workspace.title")}</h2>
          <p className="text-slate-300">{t("features.workspace.desc")}</p>
          <ul className="space-y-1 text-xs text-slate-300">
            <li>• {t("features.workspace.point1")}</li>
            <li>• {t("features.workspace.point2")}</li>
            <li>• {t("features.workspace.point3")}</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-xs">
          <p className="text-[11px] text-slate-400">{t("features.workspace.preview")}</p>
          <div className="mt-3 grid grid-cols-3 gap-3 text-[11px]">
            <div className="rounded-xl bg-slate-900/80 p-3">
              <p className="text-slate-400">{t("features.workspace.chartLabel")}</p>
              <p className="mt-1 text-sm font-semibold text-slate-50">
                {t("features.workspace.chartLayout")}
              </p>
              <p className="mt-1 text-slate-400">{t("features.workspace.chartDesc")}</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 p-3">
              <p className="text-slate-400">{t("features.workspace.watchlistLabel")}</p>
              <p className="mt-1 text-sm font-semibold text-slate-50">
                {t("features.workspace.watchlistCustom")}
              </p>
              <p className="mt-1 text-slate-400">{t("features.workspace.watchlistDesc")}</p>
            </div>
            <div className="rounded-xl bg-slate-900/80 p-3">
              <p className="text-slate-400">{t("features.workspace.ordersLabel")}</p>
              <p className="mt-1 text-sm font-semibold text-slate-50">
                {t("features.workspace.ordersFast")}
              </p>
              <p className="mt-1 text-slate-400">{t("features.workspace.ordersDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* GROUPED BLOCKS */}
      <section className="grid gap-4 md:grid-cols-3 reveal text-xs">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <h2 className="text-sm font-semibold text-slate-50">
            {t("features.ai.title")}
          </h2>
          <ul className="mt-2 space-y-1 text-slate-300">
            <li>• {t("features.ai.point1")}</li>
            <li>• {t("features.ai.point2")}</li>
            <li>• {t("features.ai.point3")}</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <h2 className="text-sm font-semibold text-slate-50">
            {t("features.newTraders.title")}
          </h2>
          <ul className="mt-2 space-y-1 text-slate-300">
            <li>• {t("features.newTraders.point1")}</li>
            <li>• {t("features.newTraders.point2")}</li>
            <li>• {t("features.newTraders.point3")}</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <h2 className="text-sm font-semibold text-slate-50">
            {t("features.platform.title")}
          </h2>
          <ul className="mt-2 space-y-1 text-slate-300">
            <li>• {t("features.platform.point1")}</li>
            <li>• {t("features.platform.point2")}</li>
            <li>• {t("features.platform.point3")}</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
