import { motion } from "framer-motion";
import { PageHeader } from "../components/PageHeader";

export function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let's build the <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">next payment surface.</span>
          </>
        }
        subtitle="Tell us about your use case. A payments architect will respond within one business day."
      />

      <section className="relative pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_1.4fr] md:px-8">
          {/* Info card */}
          <div className="space-y-4">
            <InfoCard
              title="Sales"
              line1="sales@bestfintech.com"
              line2="+1 (888) 555-0142"
              icon="mail"
            />
            <InfoCard
              title="Support"
              line1="support@bestfintech.com"
              line2="24 / 7 incident response"
              icon="life"
            />
            <InfoCard
              title="HQ"
              line1="1 Convergence Way"
              line2="New York, NY 10004"
              icon="pin"
            />

            {/* Office card */}
            <div className="glass relative overflow-hidden rounded-2xl p-6">
              <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
              <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
                Office Hours
              </div>
              <div className="mt-2 text-white">Mon – Fri · 9:00 – 18:00 ET</div>
              <div className="mt-4 flex items-center gap-2 text-sm text-white/60">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Currently online
              </div>
            </div>
          </div>

          {/* Embedded form panel (placeholder for client's external survey) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a0e24] to-[#0b0820] p-8 md:p-10"
          >
            <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="relative">
              <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
                Get in touch
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">
                Tell us what you're building.
              </h2>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-8 grid gap-4 sm:grid-cols-2"
              >
                <Field label="First name" placeholder="Jane" />
                <Field label="Last name" placeholder="Doe" />
                <Field label="Work email" type="email" placeholder="jane@company.com" full />
                <Field label="Company" placeholder="Acme Inc." />
                <SelectField
                  label="Interest"
                  options={["Custom Cards", "Donations", "Digital Wallets", "POS & Reporting", "Multiple"]}
                />
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">
                    Tell us about your use case
                  </label>
                  <textarea
                    rows={4}
                    placeholder="We're issuing 50k cards across 4 markets…"
                    className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
                  />
                </div>

                <div className="sm:col-span-2 mt-2 flex items-center justify-between gap-4">
                  <span className="text-xs text-white/40">
                    By submitting you agree to our privacy policy.
                  </span>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-[#05060f] shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)] transition hover:shadow-[0_0_60px_-6px_rgba(168,85,247,0.7)]"
                  >
                    Send message
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </form>

              <div className="mt-6 rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-white/45">
                <span className="text-cyan-300">Note:</span> The client's external survey/contact form will be embedded
                here in production (no backend required).
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  full,
}: {
  label: string;
  placeholder: string;
  type?: string;
  full?: boolean;
}) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
      />
    </label>
  );
}

function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/55">{label}</span>
      <select
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/50 focus:bg-white/[0.06]"
        defaultValue=""
      >
        <option value="" disabled className="bg-[#0a0c1f]">
          Select an option
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#0a0c1f]">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function InfoCard({
  title,
  line1,
  line2,
  icon,
}: {
  title: string;
  line1: string;
  line2: string;
  icon: "mail" | "life" | "pin";
}) {
  const i =
    icon === "mail" ? (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 7l9 7 9-7" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ) : icon === "life" ? (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5 5l4 4M19 5l-4 4M5 19l4-4M19 19l-4-4" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );

  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition hover:border-cyan-300/20">
      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-cyan-300">
        {i}
      </span>
      <div>
        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">{title}</div>
        <div className="mt-1 text-sm text-white">{line1}</div>
        <div className="text-xs text-white/50">{line2}</div>
      </div>
    </div>
  );
}
