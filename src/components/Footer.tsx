import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-8 w-8" />
            <span className="font-display text-base tracking-tight">
              Wilson <span className="text-slate-400">&amp;</span> Wilson
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-400 max-w-xs">
            Data and systems consultancy. United Kingdom.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li><a className="hover:text-white" href="mailto:hello@wilsonandwilson.example">hello@wilsonandwilson.example</a></li>
            <li className="text-slate-400">Mon — Fri, 9:00 – 17:30 GMT</li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500">Capability</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>PostgreSQL · AWS · TypeScript</li>
            <li>R · Shiny · Python</li>
            <li>React · Tailwind · Vite</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} Wilson &amp; Wilson Data Solutions</span>
          <span>Built with TypeScript &amp; Tailwind.</span>
        </div>
      </div>
    </footer>
  );
}
