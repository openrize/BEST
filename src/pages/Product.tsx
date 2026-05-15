import { motion } from "framer-motion";
import { PageHeader } from "../components/PageHeader";
import { Link } from "../router";
import { CtaSection } from "../components/Sections";

type ProductDef = {
  slug: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  intro: string;
  capabilities: { title: string; desc: string }[];
  flow: string[];
  accent: string;
};

const PRODUCTS: Record<string, ProductDef> = {
  "custom-cards": {
    slug: "custom-cards",
    eyebrow: "Custom Card Programs",
    title: (
      <>
        Issue cards that look like <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">your brand.</span>
      </>
    ),
    subtitle:
      "Virtual + physical issuance, BIN sponsorship, real-time controls, and tokenization for Apple/Google Pay — under one program.",
    intro:
      "From corporate spend cards to consumer debit and prepaid programs, BEST gives you everything you need to launch a compliant card program in days, not months.",
    capabilities: [
      { title: "Virtual + Physical", desc: "Instant virtual issuance with optional physical fulfillment." },
      { title: "BIN Sponsorship", desc: "Skip bank negotiations — we provide compliant BIN access out of the box." },
      { title: "Tokenization", desc: "Apple Pay, Google Pay, and network token provisioning included." },
      { title: "Real-time Controls", desc: "MCC blocks, velocity limits, geo controls — fully programmable." },
      { title: "Dispute Tooling", desc: "Chargeback workflows built directly into your operator console." },
      { title: "Program Analytics", desc: "Spend insights, cohort reporting, and cardholder lifecycle dashboards." },
    ],
    flow: ["Apply", "KYC", "Issue", "Provision", "Spend", "Reconcile"],
    accent: "from-cyan-400 to-blue-500",
  },
  donations: {
    slug: "donations",
    eyebrow: "Donation Platforms",
    title: (
      <>
        Frictionless giving, <span className="bg-gradient-to-r from-rose-300 to-violet-400 bg-clip-text text-transparent">fully compliant.</span>
      </>
    ),
    subtitle:
      "Run donation campaigns at any scale — recurring giving, donor CRM exports, tax receipts, multi-currency, all PCI-compliant.",
    intro:
      "Built for nonprofits, foundations, and giving days. Handle volume spikes without breaking the donor experience.",
    capabilities: [
      { title: "Recurring Giving", desc: "Subscription billing engineered for retention." },
      { title: "Donor CRM", desc: "Native exports to Salesforce NPSP, HubSpot, and more." },
      { title: "Tax Receipts", desc: "Automated, jurisdiction-aware receipt generation." },
      { title: "Multi-currency", desc: "Accept in 42 currencies, settle in your home currency." },
      { title: "Embeddable Widgets", desc: "Drop-in React/JS components for your existing site." },
      { title: "Campaign Analytics", desc: "Real-time dashboards for fundraisers and execs." },
    ],
    flow: ["Pledge", "Pay", "Receipt", "CRM Sync", "Reporting"],
    accent: "from-rose-400 to-violet-500",
  },
  wallets: {
    slug: "wallets",
    eyebrow: "Digital Wallets",
    title: (
      <>
        Tokenized wallets for <span className="bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">every ecosystem.</span>
      </>
    ),
    subtitle:
      "Stored-value, P2P transfers, instant funding, and an embedded SDK for partners. All on a unified, ledger-accurate substrate.",
    intro:
      "Whether you're building consumer wallets, B2B treasury accounts, or embedded finance for partners — the wallet primitives compose to fit.",
    capabilities: [
      { title: "Stored-value Ledger", desc: "Double-entry accounting at the core. Provable balances." },
      { title: "P2P Transfers", desc: "Instant intra-platform transfers with idempotency guarantees." },
      { title: "Instant Funding", desc: "Card, ACH, and pay-by-bank funding rails." },
      { title: "Embedded SDK", desc: "White-label wallet UX for web, iOS, and Android." },
      { title: "Compliance Workflows", desc: "KYC, sanctions, transaction monitoring built-in." },
      { title: "Treasury Tools", desc: "Sweep, hold, and yield programs available." },
    ],
    flow: ["Open", "Fund", "Hold", "Transfer", "Withdraw"],
    accent: "from-violet-400 to-fuchsia-500",
  },
  pos: {
    slug: "pos",
    eyebrow: "POS & Reporting",
    title: (
      <>
        Modern POS, <span className="bg-gradient-to-r from-emerald-300 to-cyan-400 bg-clip-text text-transparent">finance-grade reporting.</span>
      </>
    ),
    subtitle:
      "Hardware-agnostic acceptance unified with real-time analytics, multi-location dashboards, and reconciliation built for finance teams.",
    intro:
      "We work with the terminals you already have. The value is in the platform: reconciliation, reporting, and a unified ledger across locations and acquirers.",
    capabilities: [
      { title: "Hardware-agnostic", desc: "Verifone, Ingenico, Square — bring your own terminal fleet." },
      { title: "Multi-location", desc: "Roll-up dashboards with location-level drill-downs." },
      { title: "Reconciliation", desc: "Automated end-of-day reconciliation across acquirers." },
      { title: "Real-time Dashboards", desc: "Live volume, AOV, and cohort metrics for ops teams." },
      { title: "Tipping & Splits", desc: "Configurable tipping, splits, and pooled tip workflows." },
      { title: "Exports", desc: "Native exports to NetSuite, QuickBooks, Sage, Xero." },
    ],
    flow: ["Tap", "Authorize", "Capture", "Report", "Reconcile", "Settle"],
    accent: "from-emerald-400 to-cyan-500",
  },
};

export function ProductPage({ slug }: { slug: string }) {
  const product = PRODUCTS[slug];
  if (!product) return <NotFound />;

  return (
    <>
      <PageHeader eyebrow={product.eyebrow} title={product.title} subtitle={product.subtitle} />

      {/* Intro + visual */}
      <section className="relative pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <p className="text-lg text-white/65">{product.intro}</p>
            <div className="relative">
              <div className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${product.accent} p-1`}>
                <div className="rounded-[20px] bg-[#070a18] p-8">
                  <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
                    Reference Flow
                  </div>
                  <div className="mt-5 space-y-3">
                    {product.flow.map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-center gap-3"
                      >
                        <span className={`grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br ${product.accent} font-mono text-xs font-bold text-[#05060f]`}>
                          {i + 1}
                        </span>
                        <span className="text-white">{step}</span>
                        {i < product.flow.length - 1 && (
                          <span className="ml-auto text-white/20">→</span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">Capabilities</div>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Everything you need to ship — nothing you don't.
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.capabilities.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition hover:border-white/15"
              >
                <span className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${product.accent} opacity-0 blur-3xl transition group-hover:opacity-30`} />
                <div className={`mb-4 h-1 w-10 rounded-full bg-gradient-to-r ${product.accent}`} />
                <div className="text-base font-semibold text-white">{c.title}</div>
                <p className="mt-1.5 text-sm text-white/55">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-5 pt-32">
      <div className="text-center">
        <div className="font-display text-6xl font-semibold text-white">404</div>
        <div className="mt-2 text-white/55">Product not found</div>
        <Link to="/" className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-white">
          Back home
        </Link>
      </div>
    </section>
  );
}
