import { motion } from "framer-motion";
import { Link } from "../router";

export function TrustSection() {
  const partners = ["VISA", "MASTERCARD", "FISERV", "PLAID", "STRIPE", "FIS", "MARQETA", "GALILEO"];
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-center">
          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
            Trusted Infrastructure
          </div>
          <h3 className="mt-3 text-xl text-white/80 md:text-2xl">
            Wired into the rails that move global money.
          </h3>
        </div>

        <div className="relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#05060f] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#05060f] to-transparent" />
          <div className="marquee-track flex w-max gap-14">
            {[...partners, ...partners].map((p, i) => (
              <div
                key={i}
                className="grid h-12 min-w-[140px] place-items-center rounded-xl border border-white/5 bg-white/[0.02] px-6 font-display text-base font-semibold tracking-[0.18em] text-white/40 transition hover:text-white"
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { v: "$4.2B+", l: "Volume Processed" },
            { v: "12M+", l: "Active End-Users" },
            { v: "99.99%", l: "Platform Uptime" },
            { v: "20+ yrs", l: "Compliance Pedigree" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass relative overflow-hidden rounded-2xl p-6 text-center"
            >
              <div className="font-display text-3xl font-semibold text-white md:text-4xl">
                <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">{s.v}</span>
              </div>
              <div className="mt-1 text-xs text-white/50">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesGrid() {
  const features = [
    {
      title: "Compliance-first by design",
      desc: "PCI-DSS Level 1, SOC 2 Type II, BSA/AML, and CAMS-led oversight baked into every layer.",
      icon: "shield",
    },
    {
      title: "Sub-50ms decisioning",
      desc: "Real-time risk and authorization across distributed regional rails.",
      icon: "bolt",
    },
    {
      title: "Composable APIs",
      desc: "Wire any product into your stack with idempotent REST + webhook contracts.",
      icon: "code",
    },
    {
      title: "Unified ledger",
      desc: "A single double-entry ledger spanning cards, wallets, donations, and POS.",
      icon: "ledger",
    },
    {
      title: "Insights that ship",
      desc: "Pre-built dashboards, exports, and reconciliation for finance teams.",
      icon: "chart",
    },
    {
      title: "White-label everywhere",
      desc: "Issue under your brand with full UX and program control.",
      icon: "tag",
    },
  ];

  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">Platform</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Engineered for the next generation of <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">money movement.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/55 md:justify-self-end">
            Every component is built to be composable, observable, and auditable — from the first API call to the last reconciled cent.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition hover:border-cyan-300/30 hover:bg-white/[0.04]"
            >
              <span className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-500/0 blur-3xl transition group-hover:bg-cyan-500/20" />
              <FeatureIcon name={f.icon} />
              <div className="mt-4 text-base font-semibold text-white">{f.title}</div>
              <p className="mt-1.5 text-sm text-white/55">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const wrap = "grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-cyan-300";
  switch (name) {
    case "shield":
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      );
    case "bolt":
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
          </svg>
        </span>
      );
    case "code":
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M9 8l-5 4 5 4M15 8l5 4-5 4M14 5l-4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      );
    case "ledger":
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      );
    case "chart":
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M4 19h16M6 16l4-6 4 4 4-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      );
    case "tag":
      return (
        <span className={wrap}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M3 12V4h8l10 10-8 8L3 12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="8" cy="9" r="1.5" fill="currentColor" />
          </svg>
        </span>
      );
  }
  return null;
}

export function CtaSection() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0a0e24] via-[#070a18] to-[#0b0820] p-10 md:p-16">
          {/* Glow */}
          <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-cyan-500/30 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-violet-500/30 blur-[120px]" />
          <div className="absolute inset-0 bg-grid opacity-30" />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
                Ready when you are
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight text-white md:text-5xl">
                Build payments that feel <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">inevitable.</span>
              </h2>
              <p className="mt-4 max-w-md text-white/60">
                Talk to a payments architect. We'll map your use case to the right modules and have a sandbox in your hands within days.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-[#05060f] shadow-[0_0_50px_-10px_rgba(34,211,238,0.6)]"
                >
                  Book a call
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white"
                >
                  Read our insights
                </Link>
              </div>
            </div>

            <div className="relative">
              <CtaVisual />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaVisual() {
  return (
    <div className="relative mx-auto aspect-square max-w-sm">
      {/* Concentric circles */}
      {[1, 2, 3, 4].map((r, i) => (
        <div
          key={r}
          className="absolute inset-0 rounded-full border border-white/10"
          style={{
            transform: `scale(${1 - i * 0.18})`,
            opacity: 0.6 - i * 0.1,
            animation: `aurora1 ${8 + i * 2}s ease-in-out infinite`,
          }}
        />
      ))}
      {/* Center logo */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-[0_0_60px_-10px_rgba(34,211,238,0.7)]">
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#05060f]" fill="none">
            <path d="M5 5h9a4 4 0 0 1 0 8H5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M5 11h10a4 4 0 0 1 0 8H5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      {/* Orbiting dots */}
      {[0, 90, 180, 270].map((deg, i) => (
        <div
          key={deg}
          className="absolute inset-0"
          style={{ transform: `rotate(${deg}deg)`, animation: `spin-slow ${20 + i * 4}s linear infinite` }}
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
        </div>
      ))}
    </div>
  );
}
