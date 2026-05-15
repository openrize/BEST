import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "../router";

type Product = {
  id: string;
  to: string;
  eyebrow: string;
  title: string;
  desc: string;
  long: string;
  features: string[];
  accent: string; // tailwind gradient stops
  glow: string;
  visual: "card" | "heart" | "wallet" | "chart";
};

const PRODUCTS: Product[] = [
  {
    id: "cards",
    to: "/products/custom-cards",
    eyebrow: "Issuance",
    title: "Custom Card Programs",
    desc: "Branded debit, prepaid & corporate cards — issued in days, not months.",
    long: "Issue physical and virtual cards under your brand with white-label control. Built-in BIN sponsorship, KYC, and program management.",
    features: ["Virtual + physical issuance", "BIN sponsorship", "Tokenized for Apple/Google Pay", "Real-time controls"],
    accent: "from-cyan-400 to-blue-500",
    glow: "rgba(34,211,238,0.45)",
    visual: "card",
  },
  {
    id: "donations",
    to: "/products/donations",
    eyebrow: "Giving",
    title: "Donation Platforms",
    desc: "Frictionless giving with full transparency and compliant reporting.",
    long: "PCI-compliant donation flows with recurring giving, tax receipts, and donor analytics — designed for nonprofits at any scale.",
    features: ["Recurring giving", "Donor CRM exports", "Tax receipts", "Multi-currency"],
    accent: "from-rose-400 to-violet-500",
    glow: "rgba(244,114,182,0.45)",
    visual: "heart",
  },
  {
    id: "wallets",
    to: "/products/wallets",
    eyebrow: "Money Movement",
    title: "Digital Wallets",
    desc: "Tokenized wallets for consumer, B2B, and embedded ecosystems.",
    long: "Stored-value accounts with peer transfers, instant funding, and embedded finance APIs. Ledger-grade accuracy at scale.",
    features: ["Stored-value ledger", "P2P transfers", "Instant funding", "Embedded SDK"],
    accent: "from-violet-400 to-fuchsia-500",
    glow: "rgba(168,85,247,0.45)",
    visual: "wallet",
  },
  {
    id: "pos",
    to: "/products/pos",
    eyebrow: "Acceptance",
    title: "POS & Reporting Systems",
    desc: "Modern point-of-sale unified with real-time analytics & reconciliation.",
    long: "Hardware-agnostic acceptance with deep reporting, multi-location dashboards, and reconciliation built for finance teams.",
    features: ["Multi-location", "Real-time dashboards", "Reconciliation", "Hardware-agnostic"],
    accent: "from-emerald-400 to-cyan-500",
    glow: "rgba(52,211,153,0.45)",
    visual: "chart",
  },
];

export function ProductPanels() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="products" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
            <span className="h-1 w-1 rounded-full bg-cyan-300" />
            The Suite
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Four products. <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">One payment fabric.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/55">
            Hover any panel to see it come alive. Each module is composable, API-first, and engineered for scale.
          </p>
        </div>

        <div
          className="mt-14 grid gap-5 md:grid-cols-2"
          onMouseLeave={() => setActive(null)}
        >
          {PRODUCTS.map((p, i) => (
            <ProductPanel
              key={p.id}
              product={p}
              isActive={active === p.id}
              isDimmed={active !== null && active !== p.id}
              onHover={() => setActive(p.id)}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductPanel({
  product,
  isActive,
  isDimmed,
  onHover,
  index,
}: {
  product: Product;
  isActive: boolean;
  isDimmed: boolean;
  onHover: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHover}
      onFocus={onHover}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-7 transition-all duration-500 ${
        isActive ? "scale-[1.01] border-white/20" : ""
      } ${isDimmed ? "opacity-55" : ""}`}
      style={{
        boxShadow: isActive ? `0 30px 80px -30px ${product.glow}` : "none",
      }}
    >
      {/* Animated background glow */}
      <div
        className={`pointer-events-none absolute -inset-1 -z-10 rounded-3xl opacity-0 blur-2xl transition-opacity duration-700 ${
          isActive ? "opacity-100" : ""
        }`}
        style={{
          background: `radial-gradient(80% 60% at 50% 20%, ${product.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Light sweep on hover */}
      <span className="light-sweep pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" />

      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
        <div>
          <div
            className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white/70`}
          >
            <span className={`h-1 w-1 rounded-full bg-gradient-to-r ${product.accent}`} />
            {product.eyebrow}
          </div>

          <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-white md:text-[28px]">
            {product.title}
          </h3>
          <p className="mt-3 text-sm text-white/60">{product.desc}</p>

          {/* Expandable details */}
          <AnimatePresence initial={false}>
            {isActive && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-4 text-sm text-white/55">{product.long}</p>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {product.features.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                      className="flex items-center gap-2 text-xs text-white/70"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-cyan-300" fill="none">
                        <path d="M5 12l5 5 9-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <Link
            to={product.to}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white"
          >
            <span className={`bg-gradient-to-r ${product.accent} bg-clip-text text-transparent`}>
              Explore {product.title.split(" ")[0]}
            </span>
            <span className={`grid h-7 w-7 place-items-center rounded-full border border-white/10 transition group-hover:translate-x-1 group-hover:border-white/30`}>
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Visual */}
        <div className="relative min-h-[180px] md:min-h-0">
          <ProductVisual type={product.visual} accent={product.accent} active={isActive} />
        </div>
      </div>
    </motion.div>
  );
}

function ProductVisual({
  type,
  accent,
  active,
}: {
  type: Product["visual"];
  accent: string;
  active: boolean;
}) {
  if (type === "card") {
    return (
      <div className="relative h-full w-full">
        <div
          className={`absolute right-2 top-1/2 aspect-[1.6/1] w-[78%] -translate-y-1/2 rounded-xl bg-gradient-to-br ${accent} p-4 transition-all duration-500 ${
            active ? "rotate-[-4deg]" : "rotate-[2deg]"
          }`}
          style={{ boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)" }}
        >
          <div className="flex h-full flex-col justify-between text-[#05060f]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest">BEST</span>
              <span className="text-[9px] tracking-widest opacity-80">VIRTUAL</span>
            </div>
            <div>
              <div className="font-mono text-[11px] tracking-widest">··· 8 8 8 8</div>
              <div className="mt-1 text-[9px] tracking-widest opacity-80">12 / 29</div>
            </div>
          </div>
        </div>
        <div
          className={`absolute right-6 top-1/2 aspect-[1.6/1] w-[78%] -translate-y-1/2 rounded-xl border border-white/10 bg-[#0e1330] transition-all duration-500 ${
            active ? "rotate-[5deg] translate-x-3" : "rotate-[-2deg]"
          }`}
        />
      </div>
    );
  }
  if (type === "heart") {
    return (
      <div className="relative grid h-full w-full place-items-center">
        <div className="relative">
          <div
            className={`absolute inset-0 -z-10 rounded-full bg-gradient-to-r ${accent} blur-2xl transition-opacity duration-500 ${
              active ? "opacity-90" : "opacity-50"
            }`}
          />
          <svg viewBox="0 0 100 100" className="h-32 w-32">
            <defs>
              <linearGradient id="heartg" x1="0" x2="1">
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <path
              d="M50 82 C 18 60, 12 36, 26 26 C 38 18, 50 28, 50 38 C 50 28, 62 18, 74 26 C 88 36, 82 60, 50 82 Z"
              fill="url(#heartg)"
              opacity="0.85"
            />
          </svg>
          {/* Floating coin */}
          <div
            className={`absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-yellow-300 text-[#05060f] transition-transform duration-700 ${
              active ? "translate-y-[-8px]" : ""
            }`}
            style={{ boxShadow: "0 8px 24px -4px rgba(250,204,21,0.6)" }}
          >
            $
          </div>
        </div>
      </div>
    );
  }
  if (type === "wallet") {
    return (
      <div className="relative grid h-full w-full place-items-center">
        <div className="relative">
          <div className="h-28 w-44 rounded-2xl border border-white/15 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 p-3 backdrop-blur">
            <div className="text-[10px] tracking-widest text-white/60">WALLET BALANCE</div>
            <div className="mt-1 font-display text-xl font-semibold text-white">$ 12,480.20</div>
            <div className="mt-2 flex gap-1">
              <span className="h-1 flex-1 rounded bg-white/10" />
              <span className="h-1 flex-1 rounded bg-white/10" />
              <span className="h-1 flex-1 rounded bg-white/10" />
            </div>
          </div>
          {/* Tokens */}
          <div
            className={`absolute -right-4 -top-4 h-10 w-10 rounded-full bg-gradient-to-br ${accent} transition-transform duration-700 ${
              active ? "scale-110 -translate-y-1" : ""
            }`}
            style={{ boxShadow: "0 12px 30px -6px rgba(168,85,247,0.6)" }}
          />
          <div
            className={`absolute -bottom-3 -left-3 h-7 w-7 rounded-full bg-cyan-400 transition-transform duration-700 ${
              active ? "scale-110 translate-y-1" : ""
            }`}
            style={{ boxShadow: "0 12px 30px -6px rgba(34,211,238,0.6)" }}
          />
        </div>
      </div>
    );
  }
  return (
    <div className="relative grid h-full w-full place-items-end">
      <svg viewBox="0 0 200 100" className="h-32 w-full">
        <defs>
          <linearGradient id="bg1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lg2" x1="0" x2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        {[20, 50, 80, 110, 140, 170].map((x, i) => {
          const heights = [40, 60, 30, 70, 50, 80];
          const h = heights[i];
          return (
            <rect
              key={x}
              x={x}
              y={100 - h}
              width="14"
              height={h}
              rx="2"
              fill="url(#bg1)"
              className="transition-all duration-500"
              style={{ transform: active ? `translateY(-${i * 1}px)` : "none", transformOrigin: "bottom" }}
            />
          );
        })}
        <path
          d="M27 60 L 57 40 L 87 70 L 117 30 L 147 50 L 177 20"
          stroke="url(#lg2)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
