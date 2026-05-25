import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type FormState = {
  name: string;
  email: string;
  company: string;
  project: string;
  message: string;
};

const empty: FormState = {
  name: "",
  email: "",
  company: "",
  project: "Data engineering",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in name, email, and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("That email doesn't look right.");
      return;
    }

    setStatus("submitting");

    // Placeholder submit — swap for a real endpoint (e.g. Formspree, /api/contact)
    await new Promise((r) => setTimeout(r, 700));

    console.log("Contact submission", form);
    setStatus("success");
    setForm(empty);
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute -top-40 right-1/2 translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-fuchsia-500/15 via-brand-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-wider text-fuchsia-400">Contact</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Tell us about <span className="gradient-text">the problem</span>.
          </h2>
          <p className="mt-5 text-slate-300 text-lg">
            A short note is plenty. We&apos;ll reply within one working day to
            book a 30-minute discovery call — no obligation.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass mt-12 rounded-3xl p-6 sm:p-10 max-w-3xl mx-auto"
          noValidate
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" required>
              <input
                className={inputCls}
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                autoComplete="name"
                placeholder="Jane Doe"
              />
            </Field>
            <Field label="Email" required>
              <input
                type="email"
                className={inputCls}
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                autoComplete="email"
                placeholder="jane@company.com"
              />
            </Field>
            <Field label="Company">
              <input
                className={inputCls}
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                autoComplete="organization"
                placeholder="Optional"
              />
            </Field>
            <Field label="Project type">
              <select
                className={inputCls}
                value={form.project}
                onChange={(e) => update("project", e.target.value)}
              >
                <option>Data engineering</option>
                <option>Custom dashboards</option>
                <option>Bespoke web systems</option>
                <option>Automation &amp; AI</option>
                <option>Reporting &amp; finance</option>
                <option>Other</option>
              </select>
            </Field>
          </div>

          <Field label="What are you trying to solve?" required className="mt-5">
            <textarea
              className={`${inputCls} min-h-[140px] resize-y`}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="A few sentences is plenty…"
            />
          </Field>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
            >
              {error}
            </div>
          )}
          {status === "success" && (
            <div
              role="status"
              className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
            >
              Thanks — message received. We&apos;ll be in touch shortly.
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              By submitting you agree to be contacted about your enquiry.
            </p>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-brand-500/40 transition-shadow"
            >
              {status === "submitting" ? "Sending…" : "Send enquiry"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-brand-400/60 focus:ring-2 focus:ring-brand-500/30 transition";

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">
        {label}
        {required && <span className="text-fuchsia-400"> *</span>}
      </span>
      {children}
    </label>
  );
}
