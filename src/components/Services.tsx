type Service = {
  title: string;
  body: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    title: "Data engineering",
    body: "Postgres, RDS, ETL, AWS — pipelines you can trust and inspect, not black boxes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M3 5v6c0 1.7 4 3 9 3s9-1.3 9-3V5"/>
        <path d="M3 11v6c0 1.7 4 3 9 3s9-1.3 9-3v-6"/>
      </svg>
    ),
  },
  {
    title: "Custom dashboards",
    body: "React, Shiny, Plotly — operational dashboards that get used every day, not screenshots in slide decks.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2"/>
        <path d="M3 10h18"/>
        <path d="M9 14l2 2 4-4"/>
      </svg>
    ),
  },
  {
    title: "Bespoke web systems",
    body: "Internal portals, booking systems, payroll & invoicing tools — designed around how the team actually works.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v16H4z"/>
        <path d="M4 9h16"/>
        <circle cx="7" cy="6.5" r=".5" fill="currentColor"/>
        <circle cx="9.5" cy="6.5" r=".5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    title: "Automation & AI",
    body: "Routine work removed: scheduled jobs, agent assistants, OpenAI / Anthropic integrations, email and WhatsApp workflows.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="7" width="12" height="11" rx="2"/>
        <path d="M12 4v3"/>
        <circle cx="9" cy="12" r="1"/>
        <circle cx="15" cy="12" r="1"/>
        <path d="M9 16h6"/>
      </svg>
    ),
  },
  {
    title: "Reporting & finance",
    body: "Gross profit, margin, payroll & invoicing reports — built around real workflows, not toy demos.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18"/>
        <path d="M7 15l4-6 3 4 5-8"/>
      </svg>
    ),
  },
  {
    title: "Cloud & infrastructure",
    body: "AWS EC2, RDS, Secrets Manager, Route 53 — production-grade plumbing, sensible costs, documented.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 18a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20 11a4 4 0 0 1-1 7H7z"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-wider text-brand-400">What we do</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            One team. The full <span className="gradient-text">data stack</span>.
          </h2>
          <p className="mt-5 text-slate-300 text-lg leading-relaxed">
            From the database up to the dashboard, we design and build the
            connective tissue that makes a business run smoother — and prove
            it with numbers.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="glass group rounded-2xl p-6 hover:border-white/20 transition-colors"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-brand-500/20 to-fuchsia-500/20 border border-white/10 flex items-center justify-center text-brand-300 group-hover:text-white transition-colors">
                <div className="h-5 w-5">{s.icon}</div>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
