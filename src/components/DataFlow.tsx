export default function DataFlow() {
  return (
    <section id="flow" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-fuchsia-400">How we work</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
              Clean data <span className="gradient-text">in motion</span>.
            </h2>
            <p className="mt-5 text-slate-300 text-lg leading-relaxed">
              We map every source, route, and rule before writing a line of
              code. Once the flow is right, the dashboards, reports and
              automations almost build themselves.
            </p>
            <ul className="mt-8 space-y-4 text-slate-200">
              {[
                ["Discover", "Sit with the team. Walk the process end-to-end."],
                ["Design", "Sketch the data model and the moving parts."],
                ["Deliver", "Build, ship, document, and stay close as it lands."],
              ].map(([k, v]) => (
                <li key={k} className="flex gap-4">
                  <span className="mt-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 px-2 text-xs font-bold text-white">
                    {k[0]}
                  </span>
                  <div>
                    <div className="font-semibold text-white">{k}</div>
                    <div className="text-sm text-slate-300">{v}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -m-6 rounded-3xl bg-gradient-to-br from-brand-500/10 via-fuchsia-500/10 to-transparent blur-2xl pointer-events-none" />
            <div className="glass relative rounded-3xl p-6 sm:p-10 animate-float">
              <div className="flex items-center gap-2 mb-6">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-3 text-xs uppercase tracking-wider text-slate-400">
                  Live flow
                </span>
              </div>
              <div className="flex justify-center">
                <img
                  src="/db_flow.svg"
                  alt="Data flow diagram"
                  className="w-full max-w-[520px] drop-shadow-[0_8px_24px_rgba(59,130,246,0.25)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
