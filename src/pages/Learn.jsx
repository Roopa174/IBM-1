import { useTranslation } from "react-i18next";

export default function Learn() {
  const { t } = useTranslation();

  const path = [
    {
      level: t("learn.path.stages.0.level", "Beginner"),
      title: t("learn.path.stages.0.title", "Start with the basics"),
      points: [
        t(
          "learn.path.stages.0.points.0",
          "Understand how the platform layout works."
        ),
        t(
          "learn.path.stages.0.points.1",
          "Learn basic terms like orders, positions and P&L."
        ),
        t(
          "learn.path.stages.0.points.2",
          "See simple examples of how a trade flows end to end."
        )
      ]
    },
    {
      level: t("learn.path.stages.1.level", "Intermediate"),
      title: t("learn.path.stages.1.title", "Build your skills"),
      points: [
        t(
          "learn.path.stages.1.points.0",
          "Learn how to read charts and common indicators."
        ),
        t(
          "learn.path.stages.1.points.1",
          "Explore different types of orders and risk controls."
        ),
        t(
          "learn.path.stages.1.points.2",
          "Understand how to track your performance over time."
        )
      ]
    },
    {
      level: t("learn.path.stages.2.level", "Advanced"),
      title: t("learn.path.stages.2.title", "Refine your edge"),
      points: [
        t(
          "learn.path.stages.2.points.0",
          "Combine multiple signals into simple strategies."
        ),
        t(
          "learn.path.stages.2.points.1",
          "Review detailed performance stats and logs."
        ),
        t(
          "learn.path.stages.2.points.2",
          "Learn how to adjust size and risk as you grow."
        )
      ]
    }
  ];

  const contentTypes = [
    {
      title: t("learn.content.items.0.title", "Short guides"),
      desc: t(
        "learn.content.items.0.desc",
        "Step-by-step articles that cover one topic at a time, written in simple language."
      )
    },
    {
      title: t("learn.content.items.1.title", "Visual explanations"),
      desc: t(
        "learn.content.items.1.desc",
        "Screenshots and small diagrams that show where to click and what to look for."
      )
    },
    {
      title: t("learn.content.items.2.title", "Checklists"),
      desc: t(
        "learn.content.items.2.desc",
        "Quick lists you can follow before entering or exiting a trade so you don’t forget key points."
      )
    }
  ];

  const extras = [
    {
      title: t(
        "learn.extras.items.0.title",
        "Practice with paper trading"
      ),
      desc: t(
        "learn.extras.items.0.desc",
        "Link the Learn content directly with a demo environment so you can apply each concept without risk."
      )
    },
    {
      title: t("learn.extras.items.1.title", "Progress tracking"),
      desc: t(
        "learn.extras.items.1.desc",
        "Mark lessons as done, see what’s next and slowly move from beginner topics to advanced ones."
      )
    },
    {
      title: t(
        "learn.extras.items.2.title",
        "Multi-language content"
      ),
      desc: t(
        "learn.extras.items.2.desc",
        "Offer key learning modules in English, Tamil and Hindi so users can learn in the language they prefer."
      )
    }
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="reveal">
        <h1 className="text-2xl font-semibold">
          {t("learn.hero.title", "Learn")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          {t(
            "learn.hero.description",
            "The Learn section is designed to give you a clear path from beginner to confident trader. Everything is broken into small, practical steps so you can understand, try it, and then move to the next level."
          )}
        </p>
      </section>

      {/* Learning path */}
      <section className="space-y-3 reveal">
        <h2 className="text-sm font-semibold">
          {t("learn.path.title", "Learning path")}
        </h2>
        <p className="text-xs text-slate-300">
          {t(
            "learn.path.subtitle",
            "Move at your own pace through a structured track. You always know what you’ve completed and what comes next."
          )}
        </p>
        <div className="grid gap-4 md:grid-cols-3 text-xs">
          {path.map((stage) => (
            <div
              key={stage.level}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
            >
              <p className="text-[11px] uppercase tracking-wide text-emerald-400">
                {stage.level}
              </p>
              <h3 className="mt-1 text-sm font-semibold text-slate-100">
                {stage.title}
              </h3>
              <ul className="mt-2 space-y-1 text-slate-300">
                {stage.points.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Content types */}
      <section className="space-y-3 reveal">
        <h2 className="text-sm font-semibold">
          {t("learn.content.title", "Types of content")}
        </h2>
        <p className="text-xs text-slate-300">
          {t(
            "learn.content.subtitle",
            "Different people learn in different ways. Combine written guides, visuals and simple checklists to support every style."
          )}
        </p>
        <div className="grid gap-4 md:grid-cols-3 text-xs">
          {contentTypes.map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-100">
                {c.title}
              </h3>
              <p className="mt-2 text-slate-300">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Extra learning helpers */}
      <section className="space-y-3 reveal">
        <h2 className="text-sm font-semibold">
          {t("learn.extras.title", "Extra learning helpers")}
        </h2>
        <p className="text-xs text-slate-300">
          {t(
            "learn.extras.subtitle",
            "Make learning practical by connecting content with the tools inside the platform."
          )}
        </p>
        <div className="grid gap-4 md:grid-cols-3 text-xs">
          {extras.map((e) => (
            <div
              key={e.title}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-100">
                {e.title}
              </h3>
              <p className="mt-2 text-slate-300">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="reveal">
        <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 to-slate-900 p-4 text-xs">
          <h2 className="text-sm font-semibold text-slate-50">
            {t("learn.cta.title", "Learn, then apply")}
          </h2>
          <p className="mt-2 text-slate-300">
            {t(
              "learn.cta.text",
              "Use the Learn section together with your watchlists, paper trading and portfolio. Start small, build habits and grow your skills over time instead of rushing."
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
