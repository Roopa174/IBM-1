import { useTranslation } from "react-i18next";

export default function Support() {
  const { t } = useTranslation();

  const channels = [
    {
      title: t("support.channels.0.title", "Help Center"),
      desc: t(
        "support.channels.0.desc",
        "Browse articles, how-to guides and answers to common questions any time."
      ),
      cta: t("support.channels.0.cta", "Open Help Center")
    },
    {
      title: t("support.channels.1.title", "Email support"),
      desc: t(
        "support.channels.1.desc",
        "Send us a detailed message with screenshots if needed. Ideal for non-urgent issues."
      ),
      cta: t("support.channels.1.cta", "Send email")
    },
    {
      title: t("support.channels.2.title", "In-app chat"),
      desc: t(
        "support.channels.2.desc",
        "Chat with the support team from inside the platform during working hours."
      ),
      cta: t("support.channels.2.cta", "Start chat")
    }
  ];

  const slaRows = [
    {
      type: t("support.sla.rows.0.type", "General questions"),
      target: t("support.sla.rows.0.target", "Within 24 hours"),
      note: t(
        "support.sla.rows.0.note",
        "Basic how-to queries, feature information and billing questions."
      )
    },
    {
      type: t("support.sla.rows.1.type", "Non-urgent issues"),
      target: t("support.sla.rows.1.target", "Within 1 business day"),
      note: t(
        "support.sla.rows.1.note",
        "Minor bugs, visual issues or anything that does not block trading."
      )
    },
    {
      type: t("support.sla.rows.2.type", "Urgent issues"),
      target: t(
        "support.sla.rows.2.target",
        "As fast as possible (priority order)"
      ),
      note: t(
        "support.sla.rows.2.note",
        "Account access problems or anything that might impact placing or managing trades."
      )
    }
  ];

  const languages = [
    t("support.languages.list.0", "English"),
    t("support.languages.list.1", "Tamil"),
    t("support.languages.list.2", "Hindi")
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="reveal">
        <h1 className="text-2xl font-semibold">
          {t("support.hero.title", "Support")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          {t(
            "support.hero.description",
            "If you get stuck, StockPro Support is here to help. Search the Help Center, raise a ticket or talk to us directly, so you can get back to focusing on your trades as quickly as possible."
          )}
        </p>
      </section>

      {/* Channels */}
      <section className="space-y-3 reveal text-xs">
        <h2 className="text-sm font-semibold">
          {t("support.channelsTitle", "Support channels")}
        </h2>
        <p className="text-slate-300">
          {t(
            "support.channelsSubtitle",
            "Choose the option that best matches what you need help with."
          )}
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {channels.map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-100">
                {c.title}
              </h3>
              <p className="mt-2 text-slate-300">{c.desc}</p>
              <button className="mt-3 rounded-full border border-slate-700 px-3 py-1.5 text-[11px] text-slate-100 hover:bg-slate-900">
                {c.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Ticket form */}
      <section className="grid gap-4 md:grid-cols-2 reveal text-xs">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <h2 className="text-sm font-semibold">
            {t("support.ticket.title", "Submit a ticket")}
          </h2>
          <p className="mt-2 text-slate-300">
            {t(
              "support.ticket.description",
              "Share enough detail so the team can understand and reproduce the issue quickly. Screenshots and exact error messages are very helpful."
            )}
          </p>
          <form className="mt-3 space-y-2">
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                {t("support.ticket.emailLabel", "Email")}
              </label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-700 bg-bg px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-accent"
                placeholder={t(
                  "support.ticket.emailPlaceholder",
                  "you@example.com"
                )}
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                {t("support.ticket.categoryLabel", "Category")}
              </label>
              <select className="w-full rounded-lg border border-slate-700 bg-bg px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-accent">
                <option>
                  {t(
                    "support.ticket.categories.account",
                    "Account & login"
                  )}
                </option>
                <option>
                  {t("support.ticket.categories.data", "Data / charts")}
                </option>
                <option>
                  {t(
                    "support.ticket.categories.orders",
                    "Orders & positions"
                  )}
                </option>
                <option>
                  {t(
                    "support.ticket.categories.payments",
                    "Payments & billing"
                  )}
                </option>
                <option>
                  {t("support.ticket.categories.bug", "Bug / error")}
                </option>
                <option>
                  {t(
                    "support.ticket.categories.feedback",
                    "Feedback / suggestion"
                  )}
                </option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-300">
                {t("support.ticket.messageLabel", "Message")}
              </label>
              <textarea
                rows={4}
                className="w-full rounded-lg border border-slate-700 bg-bg px-3 py-2 text-[11px] text-slate-100 outline-none focus:border-accent"
                placeholder={t(
                  "support.ticket.messagePlaceholder",
                  "Describe what happened, what you expected, and any steps to reproduce."
                )}
              />
            </div>
            <button
              type="button"
              className="mt-1 w-full rounded-full bg-primary px-3 py-2 text-[11px] font-medium text-white hover:bg-primaryDark"
            >
              {t("support.ticket.submitCta", "Submit ticket")}
            </button>
          </form>
        </div>

        {/* SLAs and languages */}
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <h2 className="text-sm font-semibold">
              {t("support.sla.title", "Response times (target)")}
            </h2>
            <p className="mt-2 text-slate-300">
              {t(
                "support.sla.description",
                "These are target response windows. Actual times may vary slightly depending on volume, but urgent issues are always prioritised."
              )}
            </p>
            <ul className="mt-3 space-y-2 text-[11px] text-slate-300">
              {slaRows.map((row) => (
                <li
                  key={row.type}
                  className="rounded-lg bg-slate-900/80 p-3"
                >
                  <p className="font-semibold text-slate-100">
                    {row.type}
                  </p>
                  <p className="mt-1 text-emerald-400">{row.target}</p>
                  <p className="mt-1">{row.note}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-[11px]">
            <h2 className="text-sm font-semibold text-slate-100">
              {t("support.languages.title", "Languages & timings")}
            </h2>
            <p className="mt-2 text-slate-300">
              {t(
                "support.languages.description",
                "Support is available during standard market days. Exact timings depend on the region you are in."
              )}
            </p>
            <p className="mt-2 text-slate-300">
              <span className="font-semibold">
                {t("support.languages.label", "Languages: ")}
              </span>
              {languages.join(" · ")}
            </p>
            <p className="mt-2 text-slate-300">
              <span className="font-semibold">
                {t(
                  "support.languages.hoursLabel",
                  "Typical support hours: "
                )}
              </span>
              {t(
                "support.languages.hoursText",
                "Market days, roughly from market open to shortly after market close, with limited coverage outside those times."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Status + reassurance */}
      <section className="reveal text-xs">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
          <h2 className="text-sm font-semibold">
            {t("support.status.title", "Platform status & updates")}
          </h2>
          <p className="mt-2 text-slate-300">
            {t(
              "support.status.description",
              "When there are known issues or maintenance windows, they will be listed on the status page. Checking there first can save you time if something is already being worked on."
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
            <span className="rounded-full bg-emerald-900/40 px-3 py-1 text-emerald-400">
              {t(
                "support.status.chips.platform",
                "Platform: Operational"
              )}
            </span>
            <span className="rounded-full bg-emerald-900/40 px-3 py-1 text-emerald-400">
              {t(
                "support.status.chips.data",
                "Data feeds: Normal"
              )}
            </span>
            <span className="rounded-full bg-emerald-900/40 px-3 py-1 text-emerald-400">
              {t("support.status.chips.orders", "Orders: Normal")}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
