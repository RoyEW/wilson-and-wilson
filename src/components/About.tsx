export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1">
            <p className="text-sm font-medium uppercase tracking-wider text-brand-400">About</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
              A small team. A <span className="gradient-text">straight line</span> to the work.
            </h2>
          </div>
          <div className="lg:col-span-2 space-y-5 text-lg text-slate-300 leading-relaxed">
            <p>
              Wilson &amp; Wilson Data Solutions is a focused consultancy built
              around senior data, finance, and systems experience — including
              years running payroll, invoicing and operations for a busy UK
              healthcare staffing business.
            </p>
            <p>
              We work directly with founders, finance leads and ops managers.
              No middle layer, no junior bait-and-switch — the person who
              scopes the project is the person who builds it.
            </p>
            <p>
              If you have data scattered across spreadsheets, emails and a
              handful of SaaS tools, we&apos;ll stitch it together into
              something you can actually run a business off.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
