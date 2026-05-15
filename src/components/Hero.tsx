import { motion } from "framer-motion";
import { Link } from "../router";
import { FloatingParticles } from "./Background";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-36 pb-28 md:pt-44 md:pb-36">
      <FloatingParticles />

      {/* Light streak */}
      <div className="pointer-events-none absolute -top-10 left-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent blur-sm" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
          </span>
          PCI-DSS · SOC 2 · BSA/AML compliant infrastructure
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-7 max-w-5xl text-center font-display text-[44px] font-semibold leading-[1.02] tracking-tight text-white md:text-[78px]"
        >
          Where Payment Solutions{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent glow-text">
              Converge
            </span>
            <svg
              viewBox="0 0 300 16"
              className="absolute -bottom-2 left-0 h-3 w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M2 10 C 80 0, 220 0, 298 10"
                stroke="url(#g1)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mx-auto mt-7 max-w-2xl text-center text-base text-white/60 md:text-lg"
        >
          Built on experience. Driven by agility. Ready for any scale. BEST Financial Technologies unifies cards, wallets, donations, and POS into a single compliant payment fabric.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-[#05060f] shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)] transition hover:shadow-[0_0_60px_-6px_rgba(168,85,247,0.7)]"
          >
            <span className="relative">Start Building</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link
            to="/our-story"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/85 backdrop-blur transition hover:bg-white/10"
          >
            <PlayDot /> Our Story
          </Link>
        </motion.div>

        {/* Hero showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-20 md:mt-24"
        >
          <HeroShowcase />
        </motion.div>
      </div>
    </section>
  );
}

function PlayDot() {
  return (
    <span className="grid h-5 w-5 place-items-center rounded-full bg-cyan-400/15 text-cyan-300">
      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

function HeroShowcase() {
  return (
    <div className="relative mx-auto max-w-5xl">
      {/* Glow halo */}
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-violet-500/20 blur-3xl" />

      {/* Outer glass */}
      <div className="glass relative overflow-hidden rounded-[28px] p-2">
        <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0a0e24] via-[#070a18] to-[#0b0820]">
          {/* Inner grid */}
          <div className="absolute inset-0 bg-grid opacity-30" />

          <div className="grid gap-6 p-6 md:grid-cols-12 md:p-8">
            {/* Left: Animated payment card */}
            <div className="md:col-span-5">
              <CardVisual />
              <div className="mt-5 grid grid-cols-3 gap-3">
                <Stat label="Uptime" value="99.99%" />
                <Stat label="Latency" value="38ms" />
                <Stat label="Coverage" value="42 mkts" />
              </div>
            </div>

            {/* Right: Live dashboard */}
            <div className="md:col-span-7">
              <DashboardVisual />
            </div>
          </div>

          {/* Bottom flow line */}
          <svg className="absolute bottom-0 left-0 h-12 w-full" viewBox="0 0 800 80" preserveAspectRatio="none">
            <path
              d="M0 60 C 200 10, 400 110, 600 30 S 900 70, 1000 30"
              stroke="url(#flow)"
              strokeWidth="1"
              fill="none"
              strokeDasharray="4 6"
              className="flow-line"
            />
            <defs>
              <linearGradient id="flow" x1="0" x2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Floating chips */}
      <FloatingChip
        className="float-slow -left-4 -top-6 md:-left-12 md:-top-8"
        icon="lock"
        title="Tokenized"
        sub="ISO 8583 · EMV"
      />
      <FloatingChip
        className="float-slower -right-4 top-1/3 md:-right-10"
        icon="bolt"
        title="Auth in 38ms"
        sub="real-time decisioning"
      />
      <FloatingChip
        className="float-slow -bottom-6 right-10 md:-bottom-8 md:right-24"
        icon="globe"
        title="42 Markets"
        sub="multi-currency rails"
      />
    </div>
  );
}

function CardVisual() {
  return (
    <div className="relative aspect-[1.6/1] w-full">
      {/* Spinning conic border */}
      <div className="absolute -inset-px overflow-hidden rounded-2xl">
        <div
          className="spin-slow absolute -inset-1/2"
          style={{
            background:
              "conic-gradient(from 0deg, transparent, #22d3ee 25%, transparent 50%, #a855f7 75%, transparent)",
            opacity: 0.7,
          }}
        />
      </div>
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e1330] via-[#10122e] to-[#1a0e2e] p-5">
        {/* Holographic shimmer */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(139,92,246,0.05) 35%, transparent 60%)",
          }}
        />
        <div className="relative flex h-full flex-col justify-between text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-[#05060f]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <path d="M5 5h9a4 4 0 0 1 0 8H5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M5 11h10a4 4 0 0 1 0 8H5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-[11px] font-medium tracking-[0.22em] text-white/70">BEST · BLACK</span>
            </div>
            <div className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] tracking-widest text-white/60">
              VIRTUAL
            </div>
          </div>

          {/* Chip */}
          <div className="absolute left-5 top-1/2 -translate-y-1/2">
            <div
              className="h-9 w-12 rounded-md"
              style={{
                background:
                  "linear-gradient(135deg, #d4af37, #8a6a1a 40%, #d4af37 70%, #8a6a1a)",
                boxShadow: "inset 0 0 6px rgba(0,0,0,0.4)",
              }}
            />
          </div>

          <div>
            <div className="font-mono text-base tracking-[0.2em] text-white/85 md:text-lg">
              4242 ·· ·· 8 8 8 8
            </div>
            <div className="mt-2 flex items-end justify-between text-[10px] tracking-widest text-white/55">
              <div>
                <div className="text-[9px] text-white/40">CARDHOLDER</div>
                <div>BFT MEMBER</div>
              </div>
              <div>
                <div className="text-[9px] text-white/40">EXPIRES</div>
                <div>12 / 29</div>
              </div>
              <div className="text-base font-semibold text-white/80">VISA</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardVisual() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a18]/80 p-4 backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-white/40">Live Volume</div>
          <div className="mt-0.5 flex items-baseline gap-2 font-display text-2xl font-semibold text-white md:text-3xl">
            $4.82M
            <span className="text-xs font-medium text-emerald-400">▲ 12.4%</span>
          </div>
        </div>
        <div className="flex gap-1.5">
          {["1H", "24H", "7D"].map((t, i) => (
            <button
              key={t}
              className={`rounded-md px-2 py-1 text-[10px] ${
                i === 1 ? "bg-white/10 text-white" : "text-white/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="relative mt-4 h-32">
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="cg" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lg" x1="0" x2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path
            d="M0 90 C 30 80, 60 60, 90 65 S 150 95, 180 75 S 240 30, 280 45 S 350 80, 400 35 L 400 120 L 0 120 Z"
            fill="url(#cg)"
          />
          <path
            d="M0 90 C 30 80, 60 60, 90 65 S 150 95, 180 75 S 240 30, 280 45 S 350 80, 400 35"
            stroke="url(#lg)"
            strokeWidth="2"
            fill="none"
          />
          {/* Pulsing dot */}
          <circle cx="400" cy="35" r="4" fill="#22d3ee">
            <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Recent transactions */}
      <div className="mt-3 space-y-1.5">
        {[
          { merchant: "Stripe Connect", amount: "+$12,420", tag: "WALLET" },
          { merchant: "Acme POS · Lane 4", amount: "+$84.20", tag: "POS" },
          { merchant: "Hope Foundation", amount: "+$1,000", tag: "DONATION" },
        ].map((tx) => (
          <div
            key={tx.merchant}
            className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs"
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="text-white/80">{tx.merchant}</span>
              <span className="rounded bg-white/5 px-1.5 py-0.5 text-[9px] tracking-widest text-cyan-300/80">
                {tx.tag}
              </span>
            </div>
            <span className="font-mono text-white/90">{tx.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-center">
      <div className="text-[10px] uppercase tracking-widest text-white/40">{label}</div>
      <div className="mt-0.5 font-display text-base font-semibold text-white">{value}</div>
    </div>
  );
}

function FloatingChip({
  className,
  icon,
  title,
  sub,
}: {
  className?: string;
  icon: "lock" | "bolt" | "globe";
  title: string;
  sub: string;
}) {
  const Icon =
    icon === "lock" ? (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ) : icon === "bolt" ? (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );

  return (
    <div
      className={`absolute hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#0a0c1f]/85 px-3 py-2 backdrop-blur-md md:inline-flex ${className ?? ""}`}
      style={{ boxShadow: "0 10px 40px -10px rgba(34,211,238,0.4)" }}
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-400/30 to-violet-500/30 text-cyan-300">
        {Icon}
      </span>
      <div className="leading-tight">
        <div className="text-xs font-semibold text-white">{title}</div>
        <div className="text-[10px] text-white/50">{sub}</div>
      </div>
    </div>
  );
}
