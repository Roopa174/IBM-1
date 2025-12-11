import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function Home() {
  const { t, i18n } = useTranslation();
  const [selectedSymbol, setSelectedSymbol] = useState("NIFTY 50");

  const watchlist = [
    { name: "NIFTY 50", change: "+0.85%", price: "22,450.25", positive: true },
    { name: "BANK NIFTY", change: "-0.40%", price: "48,120.10", positive: false },
    { name: "RELIANCE", change: "+1.20%", price: "2,750.80", positive: true },
    { name: "TCS", change: "+0.55%", price: "3,890.50", positive: true }
  ];

  const selectedData =
    watchlist.find((s) => s.name === selectedSymbol) || watchlist[0];

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="space-y-12">

      {/* HERO SECTION */}
      <section className="reveal grid gap-10 md:grid-cols-2 items-center">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-900/20 px-3 py-1 text-[11px] text-emerald-300">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>{t("home.badge")}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-semibold leading-snug">
            {t("home.heroTitle")}
          </h1>

          <p className="text-sm md:text-base text-slate-300 max-w-xl">
            {t("home.heroSubtitle")}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/signup"
              className="rounded-full bg-primary px-5 py-2.5 text-xs md:text-sm font-medium text-white hover:bg-primaryDark"
            >
              {t("home.ctaSignup")}
            </Link>

            <Link
              to="/pricing"
              className="rounded-full border border-slate-600 px-5 py-2.5 text-xs md:text-sm font-medium text-slate-100 hover:bg-slate-900"
            >
              {t("home.ctaPricing")}
            </Link>
          </div>

          <p className="text-[11px] text-slate-400">{t("home.disclaimer")}</p>
        </div>

        {/* RIGHT SIDE PREVIEW CARD */}
        <div className="reveal">
          <div className="relative mx-auto max-w-md rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900 p-4 shadow-2xl shadow-emerald-500/20">

            <div className="mb-3 flex items-center justify-between text-[11px] text-slate-300">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="font-semibold">{t("home.workspaceTitle")}</span>
              </div>
              <span className="rounded-full bg-slate-900 px-2 py-1 text-[10px] text-emerald-300">
                {t("home.live")}
              </span>
            </div>

            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3">
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <div>
                  <p className="text-slate-400">{t("home.demoSymbol")}</p>
                  <p className="text-sm font-semibold text-slate-50">STKPRO</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-emerald-400">+2.45%</p>
                  <p className="text-[10px] text-slate-400">{t("home.sessionChange")}</p>
                </div>
              </div>

              <div className="mt-3 h-28 w-full rounded-xl bg-gradient-to-tr from-slate-900 via-slate-950 to-emerald-900/50 relative overflow-hidden">
                <div className="absolute inset-0 opacity-70">
                  <svg viewBox="0 0 200 60" className="h-full w-full">
                    <polyline
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-emerald-400"
                      points="0,40 20,35 40,38 60,28 80,30 100,18 120,22 140,14 160,20 180,10 200,15"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-3 text-[11px]">
              <div className="mb-2 flex items-center justify-between text-slate-300">
                <span>{t("home.watchlistPreview")}</span>
                <span className="text-[10px] text-slate-400">{t("home.watchlistLabels")}</span>
              </div>

              <div className="space-y-1.5">
                {[{ name: "Index A", change: "+1.25%", positive: true },
                  { name: "Stock B", change: "-0.80%", positive: false },
                  { name: "Stock C", change: "+0.35%", positive: true }
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-lg bg-slate-900/80 px-2 py-1.5"
                  >
                    <span className="text-slate-200">{item.name}</span>
                    <span className={item.positive ? "text-emerald-400" : "text-red-400"}>
                      {item.change}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ⭐ ABOUT STOCKPRO — UPDATED SECTION */}
      <section className="reveal space-y-3">
        <h2 className="text-sm font-semibold">About StockPro</h2>

        <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed">
          StockPro is built to give traders a clean, simple and distraction-free 
          workspace. Instead of jumping between multiple apps, you can monitor 
          watchlists, charts, alerts and performance in one place.
        </p>

        <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed">
          Whether you are a beginner exploring the market or an experienced 
          trader tracking multiple instruments, StockPro keeps everything 
          organised and easy to navigate.
        </p>

        <p className="text-xs md:text-sm text-slate-400 max-w-3xl leading-relaxed">
          The interface adapts to your language preference, supports multi-device 
          usage, and offers a smooth layout designed for serious trading analysis.
        </p>
      </section>

      {/* MARKET SNAPSHOT */}
      <section className="reveal space-y-4">
        <h2 className="text-sm font-semibold">{t("home.marketTitle")}</h2>
        <p className="text-xs text-slate-300 max-w-2xl">{t("home.marketBody")}</p>

        <div className="grid gap-4 md:grid-cols-3 text-xs">

          {/* Watchlist */}
          <div className="md:col-span-1 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-[11px] text-slate-400 mb-2">{t("home.watchlistTitle")}</p>
            <div className="space-y-1.5">
              {watchlist.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setSelectedSymbol(item.name)}
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 ${
                    selectedSymbol === item.name
                      ? "bg-emerald-500/10 border border-emerald-500/60"
                      : "bg-slate-900/80 border border-slate-800"
                  }`}
                >
                  <span className="text-slate-200 text-[11px]">{item.name}</span>
                  <span className="text-[11px] text-slate-400">{item.price}</span>
                  <span className={item.positive ? "text-emerald-400 text-[11px]" : "text-red-400 text-[11px]"}>
                    {item.change}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Candlestick Chart */}
          <div className="md:col-span-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex items-center justify-between text-[11px] text-slate-300 mb-2">
              <div>
                <p className="text-slate-400">{t("home.selectedLabel")}</p>
                <p className="text-sm font-semibold text-slate-50">{selectedData.name}</p>
              </div>
              <div className="text-right">
                <p className={selectedData.positive ? "text-sm font-semibold text-emerald-400" : "text-sm font-semibold text-red-400"}>
                  {selectedData.change}
                </p>
                <p className="text-[10px] text-slate-400">{t("home.mockDataNote")}</p>
              </div>
            </div>

            <div className="mt-2 h-32 w-full rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden">
              <svg viewBox="0 0 200 80" className="h-full w-full">
                <line x1="0" y1="20" x2="200" y2="20" stroke="rgba(148,163,184,0.2)" />
                <line x1="0" y1="40" x2="200" y2="40" stroke="rgba(148,163,184,0.2)" />
                <line x1="0" y1="60" x2="200" y2="60" stroke="rgba(148,163,184,0.2)" />

                {[
                  { x: 20, open: 55, close: 40, high: 35, low: 60, positive: true },
                  { x: 50, open: 40, close: 50, high: 35, low: 60, positive: false },
                  { x: 80, open: 50, close: 30, high: 28, low: 60, positive: true },
                  { x: 110, open: 32, close: 45, high: 30, low: 55, positive: false },
                  { x: 140, open: 44, close: 25, high: 22, low: 55, positive: true },
                  { x: 170, open: 26, close: 35, high: 24, low: 50, positive: false }
                ].map((candle, idx) => (
                  <g key={idx}>
                    <line
                      x1={candle.x}
                      y1={candle.high}
                      x2={candle.x}
                      y2={candle.low}
                      stroke="rgb(148,163,184)"
                      strokeWidth="1"
                    />
                    <rect
                      x={candle.x - 4}
                      y={Math.min(candle.open, candle.close)}
                      width="8"
                      height={Math.abs(candle.open - candle.close)}
                      fill={candle.positive ? "rgb(52,211,153)" : "rgb(248,113,113)"}
                      opacity="0.85"
                      rx="1"
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="reveal grid gap-4 md:grid-cols-3 text-xs">
        <StatCard
          label={t("home.stats.languages.label")}
          value={t("home.stats.languages.value")}
          desc={t("home.stats.languages.desc")}
        />
        <StatCard
          label={t("home.stats.layout.label")}
          value={t("home.stats.layout.value")}
          desc={t("home.stats.layout.desc")}
        />
        <StatCard
          label={t("home.stats.plans.label")}
          value={t("home.stats.plans.value")}
          desc={t("home.stats.plans.desc")}
        />
      </section>

      {/* FEATURES */}
      <section className="reveal space-y-4">
        <h2 className="text-sm font-semibold">{t("home.whyTitle")}</h2>
        <p className="text-xs text-slate-300 max-w-2xl">{t("home.whyBody")}</p>

        <div className="grid gap-4 md:grid-cols-3 text-xs">
          <FeatureCard
            title={t("home.feature.clean.title")}
            points={[
              t("home.feature.clean.point1"),
              t("home.feature.clean.point2"),
              t("home.feature.clean.point3")
            ]}
          />
          <FeatureCard
            title={t("home.feature.multiLang.title")}
            points={[
              t("home.feature.multiLang.point1"),
              t("home.feature.multiLang.point2"),
              t("home.feature.multiLang.point3")
            ]}
          />
          <FeatureCard
            title={t("home.feature.learning.title")}
            points={[
              t("home.feature.learning.point1"),
              t("home.feature.learning.point2"),
              t("home.feature.learning.point3")
            ]}
          />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="reveal space-y-4">
        <h2 className="text-sm font-semibold">{t("home.testimonialsTitle")}</h2>
        <p className="text-xs text-slate-300 max-w-2xl">{t("home.testimonialsBody")}</p>

        <div className="grid gap-4 md:grid-cols-3 text-xs">
          <TestimonialCard
            name={t("home.testimonial.arun.name")}
            text={t("home.testimonial.arun.text")}
          />
          <TestimonialCard
            name={t("home.testimonial.meena.name")}
            text={t("home.testimonial.meena.text")}
          />
          <TestimonialCard
            name={t("home.testimonial.rahul.name")}
            text={t("home.testimonial.rahul.text")}
          />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="reveal">
        <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-900/40 via-slate-950 to-slate-950 px-5 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs md:text-sm">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-emerald-300">{t("home.finalBadge")}</p>

            <h2 className="mt-1 text-sm md:text-base font-semibold text-slate-50">{t("home.finalTitle")}</h2>

            <p className="mt-1 text-[11px] text-slate-300">{t("home.finalBody")}</p>
          </div>

          <div className="flex gap-2">
            <Link
              to="/signup"
              className="rounded-full bg-primary px-4 py-2 text-[11px] font-medium text-white hover:bg-primaryDark"
            >
              {t("home.finalCtaSignup")}
            </Link>
            <Link
              to="/learn"
              className="rounded-full border border-slate-600 px-4 py-2 text-[11px] font-medium text-slate-100 hover:bg-slate-900"
            >
              {t("home.finalCtaLearn")}
            </Link>
          </div>
        </div>
      </section>

      {/* FLOATING LANGUAGE SWITCHER */}
      <div className="fixed bottom-4 right-4 z-40">
        <div className="rounded-full border border-slate-700 bg-slate-950/90 px-2 py-1 flex items-center gap-1 shadow-lg">
          <span className="text-[10px] text-slate-400 px-1">{t("home.languageLabel")}</span>
          <button onClick={() => changeLang("en")} className="text-[11px] px-2 py-1 rounded-full hover:bg-slate-800 text-slate-100">EN</button>
          <button onClick={() => changeLang("ta")} className="text-[11px] px-2 py-1 rounded-full hover:bg-slate-800 text-slate-100">தமிழ்</button>
          <button onClick={() => changeLang("hi")} className="text-[11px] px-2 py-1 rounded-full hover:bg-slate-800 text-slate-100">हिन्दी</button>
        </div>
      </div>

    </div>
  );
}

/* REUSABLE COMPONENTS */
function StatCard({ label, value, desc }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-slate-50">{value}</p>
      <p className="mt-1 text-[11px] text-slate-300">{desc}</p>
    </div>
  );
}

function FeatureCard({ title, points }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <ul className="mt-2 space-y-1 text-[11px] text-slate-300">
        {points.map((p) => (
          <li key={p}>• {p}</li>
        ))}
      </ul>
    </div>
  );
}

function TestimonialCard({ name, text }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <p className="text-xs font-semibold text-slate-100">{name}</p>
      <p className="mt-2 text-[11px] text-slate-300">{text}</p>
    </div>
  );
}
