import { useTranslation } from "react-i18next";

export default function Pricing() {
  const { t } = useTranslation(); // using default namespace

  const plans = [
    {
      name: t("pricing.plans.free.name", "Free"),
      price: t("pricing.plans.free.price", "$0"),
      tag: t("pricing.plans.free.tag", "Forever"),
      highlight: false,
      bestFor: t(
        "pricing.plans.free.bestFor",
        "New traders who are just starting and want to explore the platform with no risk."
      ),
      features: [
        t(
          "pricing.plans.free.features.0",
          "Real-time prices for a limited set of instruments"
        ),
        t(
          "pricing.plans.free.features.1",
          "Basic watchlist and portfolio tracking"
        ),
        t(
          "pricing.plans.free.features.2",
          "Single custom watchlist"
        ),
        t(
          "pricing.plans.free.features.3",
          "Access to Learn section (beginner content)"
        ),
        t(
          "pricing.plans.free.features.4",
          "Community / basic email support"
        )
      ]
    },
    {
      name: t("pricing.plans.pro.name", "Pro"),
      price: t("pricing.plans.pro.price", "$15"),
      tag: t("pricing.plans.pro.tag", "/month"),
      highlight: true,
      bestFor: t(
        "pricing.plans.pro.bestFor",
        "Active traders who need advanced charts, alerts and smarter insights every day."
      ),
      features: [
        t("pricing.plans.pro.features.0", "Everything in Free"),
        t(
          "pricing.plans.pro.features.1",
          "Full market coverage and advanced charting tools"
        ),
        t(
          "pricing.plans.pro.features.2",
          "Unlimited watchlists and saved layouts"
        ),
        t(
          "pricing.plans.pro.features.3",
          "Custom price, indicator and news alerts"
        ),
        t(
          "pricing.plans.pro.features.4",
          "Access to intermediate & strategy content"
        ),
        t(
          "pricing.plans.pro.features.5",
          "Priority email support and in-app chat"
        )
      ]
    },
    {
      name: t("pricing.plans.elite.name", "Elite"),
      price: t("pricing.plans.elite.price", "$39"),
      tag: t("pricing.plans.elite.tag", "/month"),
      highlight: false,
      bestFor: t(
        "pricing.plans.elite.bestFor",
        "Full-time traders and small desks who need maximum control, data and support."
      ),
      features: [
        t("pricing.plans.elite.features.0", "Everything in Pro"),
        t(
          "pricing.plans.elite.features.1",
          "Extended historical data and backtest tools"
        ),
        t(
          "pricing.plans.elite.features.2",
          "Early access to beta features and tools"
        ),
        t(
          "pricing.plans.elite.features.3",
          "Dedicated account manager (where available)"
        ),
        t(
          "pricing.plans.elite.features.4",
          "Periodic 1:1 review calls (on request)"
        ),
        t(
          "pricing.plans.elite.features.5",
          "Fast-track support with higher priority"
        )
      ]
    }
  ];

  const comparisonRows = [
    {
      feature: t("pricing.comparisonRows.0.feature", "Real-time quotes"),
      free: t("pricing.comparisonRows.0.free", "Core symbols"),
      pro: t("pricing.comparisonRows.0.pro", "Full market"),
      elite: t("pricing.comparisonRows.0.elite", "Full market")
    },
    {
      feature: t("pricing.comparisonRows.1.feature", "Advanced charting"),
      free: t("pricing.comparisonRows.1.free", "Basic"),
      pro: t("pricing.comparisonRows.1.pro", "Full"),
      elite: t("pricing.comparisonRows.1.elite", "Full + extras")
    },
    {
      feature: t("pricing.comparisonRows.2.feature", "Watchlists"),
      free: t("pricing.comparisonRows.2.free", "1 list"),
      pro: t("pricing.comparisonRows.2.pro", "Unlimited"),
      elite: t("pricing.comparisonRows.2.elite", "Unlimited")
    },
    {
      feature: t("pricing.comparisonRows.3.feature", "Alerts"),
      free: t("pricing.comparisonRows.3.free", "Basic price alerts"),
      pro: t(
        "pricing.comparisonRows.3.pro",
        "Price + indicator + news"
      ),
      elite: t(
        "pricing.comparisonRows.3.elite",
        "Full + higher limits"
      )
    },
    {
      feature: t("pricing.comparisonRows.4.feature", "Learn content"),
      free: t("pricing.comparisonRows.4.free", "Beginner"),
      pro: t(
        "pricing.comparisonRows.4.pro",
        "Beginner + Intermediate"
      ),
      elite: t(
        "pricing.comparisonRows.4.elite",
        "All levels + extras"
      )
    },
    {
      feature: t("pricing.comparisonRows.5.feature", "Support priority"),
      free: t("pricing.comparisonRows.5.free", "Standard"),
      pro: t("pricing.comparisonRows.5.pro", "Priority"),
      elite: t("pricing.comparisonRows.5.elite", "Highest")
    }
  ];

  const faqs = [
    {
      q: t(
        "pricing.faqs.0.q",
        "Can I upgrade or downgrade later?"
      ),
      a: t(
        "pricing.faqs.0.a",
        "Yes. You can change plans at any time. Changes usually apply from your next billing cycle."
      )
    },
    {
      q: t(
        "pricing.faqs.1.q",
        "Is there any contract or lock-in period?"
      ),
      a: t(
        "pricing.faqs.1.a",
        "No. Plans are billed monthly. You can cancel before the next renewal if you do not want to continue."
      )
    },
    {
      q: t(
        "pricing.faqs.2.q",
        "Do you offer a free trial of Pro or Elite?"
      ),
      a: t(
        "pricing.faqs.2.a",
        "You can start on the Free plan to explore the platform. Trials or promotions for Pro/Elite may be offered from time to time."
      )
    },
    {
      q: t(
        "pricing.faqs.3.q",
        "Will changing plans affect my existing trading account?"
      ),
      a: t(
        "pricing.faqs.3.a",
        "No. Your broker account and holdings stay the same. The plan only controls what tools and limits you have inside StockPro."
      )
    }
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="reveal">
        <h1 className="text-2xl font-semibold">
          {t("pricing.hero.title", "Pricing")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          {t(
            "pricing.hero.description",
            "Start with the basics and upgrade only when you need more. StockPro’s plans are simple and transparent, with no hidden charges or lock-in. Choose the level that matches how seriously you trade."
          )}
        </p>
      </section>

      {/* Plans */}
      <section className="grid gap-4 md:grid-cols-3 reveal">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl border p-4 text-xs ${
              plan.highlight
                ? "border-emerald-500 bg-gradient-to-br from-slate-900 to-slate-950 shadow-xl shadow-emerald-500/30"
                : "border-slate-800 bg-slate-950/60"
            }`}
          >
            <p className="text-sm font-semibold">{plan.name}</p>
            <p className="mt-1 text-lg font-semibold">
              {plan.price}
              {plan.tag && (
                <span className="text-[11px] text-slate-400">
                  {" "}
                  {plan.tag}
                </span>
              )}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              {plan.bestFor}
            </p>
            <ul className="mt-2 space-y-1 text-slate-300">
              {plan.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <button className="mt-3 w-full rounded-full bg-primary px-3 py-2 text-xs font-medium text-white hover:bg-primaryDark">
              {t("pricing.buttons.choose", "Choose")} {plan.name}
            </button>
          </div>
        ))}
      </section>

      {/* Comparison table */}
      <section className="space-y-3 reveal text-xs">
        <h2 className="text-sm font-semibold">
          {t("pricing.comparison.title", "Compare plans")}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60">
          <table className="min-w-full text-left text-[11px]">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th className="px-3 py-2">
                  {t("pricing.comparison.feature", "Feature")}
                </th>
                <th className="px-3 py-2">
                  {t("pricing.comparison.free", "Free")}
                </th>
                <th className="px-3 py-2">
                  {t("pricing.comparison.pro", "Pro")}
                </th>
                <th className="px-3 py-2">
                  {t("pricing.comparison.elite", "Elite")}
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr
                  key={row.feature}
                  className="border-t border-slate-800"
                >
                  <td className="px-3 py-2 text-slate-200">
                    {row.feature}
                  </td>
                  <td className="px-3 py-2 text-slate-300">
                    {row.free}
                  </td>
                  <td className="px-3 py-2 text-slate-300">
                    {row.pro}
                  </td>
                  <td className="px-3 py-2 text-slate-300">
                    {row.elite}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-400">
          {t(
            "pricing.comparison.note",
            "Taxes and regulatory charges may apply as per your broker and local rules. Trading always involves risk. Please use your own judgment before making any decisions."
          )}
        </p>
      </section>

      {/* Which plan is right for you */}
      <section className="space-y-3 reveal text-xs">
        <h2 className="text-sm font-semibold">
          {t(
            "pricing.planHints.title",
            "Which plan should I pick?"
          )}
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          <PlanHint
            title={t("pricing.planHints.free.title", "Free")}
            text={t(
              "pricing.planHints.free.text",
              "Use this if you are learning, testing the platform or placing only a few simple trades occasionally."
            )}
          />
          <PlanHint
            title={t("pricing.planHints.pro.title", "Pro")}
            text={t(
              "pricing.planHints.pro.text",
              "Use this if you trade regularly, rely on charts and alerts, and want a stronger toolkit without overcomplicating things."
            )}
          />
          <PlanHint
            title={t("pricing.planHints.elite.title", "Elite")}
            text={t(
              "pricing.planHints.elite.text",
              "Use this if trading is your primary work, you manage larger capital or multiple strategies, and need higher limits and extra support."
            )}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-3 reveal text-xs">
        <h2 className="text-sm font-semibold">
          {t(
            "pricing.faq.title",
            "Frequently asked questions"
          )}
        </h2>
        <div className="space-y-2 text-slate-300">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2"
            >
              <summary className="cursor-pointer text-[11px] font-semibold text-slate-100">
                {item.q}
              </summary>
              <p className="mt-2 text-[11px] text-slate-300">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

function PlanHint({ title, text }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
      <p className="text-xs font-semibold text-slate-100">
        {title} plan
      </p>
      <p className="mt-2 text-slate-300">{text}</p>
    </div>
  );
}
