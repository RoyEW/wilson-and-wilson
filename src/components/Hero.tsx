export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-gradient-to-tr from-brand-500/20 via-fuchsia-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 animate-fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Booking projects for Q3
          </span>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] animate-fade-up">
            Data and systems,
            <br />
            <span className="gradient-text">engineered to fit.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300 leading-relaxed animate-fade-up">
            Wilson &amp; Wilson Data Solutions builds the data pipelines, dashboards
            and bespoke operational systems that turn day-to-day mess into clean,
            measurable, automated flow.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up">
            <a
              href="#contact"
              className="shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 transition-shadow"
            >
              Book a discovery call
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-slate-100 hover:bg-white/10 transition-colors"
            >
              What we do
            </a>
          </div>

          <dl className="mt-16 grid grid-cols-3 gap-6 max-w-xl">
            {[
              { k: "12+", v: "Years in data & ops" },
              { k: "40+", v: "Systems delivered" },
              { k: "100%", v: "Built bespoke" },
            ].map((s) => (
              <div key={s.k} className="border-l border-white/10 pl-4">
                <dt className="font-display text-3xl font-bold text-white">{s.k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-slate-400">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
