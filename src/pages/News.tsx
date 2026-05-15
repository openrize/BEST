import { motion } from "framer-motion";
import { PageHeader } from "../components/PageHeader";

const NEWS = [
  {
    date: "Mar 12, 2026",
    tag: "Press Release",
    title: "BEST Financial Technologies expands card issuance into LATAM",
    summary:
      "Multi-currency BIN sponsorship now available across six new markets in Latin America.",
  },
  {
    date: "Feb 28, 2026",
    tag: "Partnership",
    title: "BEST partners with Hope Foundation to power national giving day",
    summary:
      "Donation infrastructure handled $4.2M in volume across 36 hours with zero downtime.",
  },
  {
    date: "Feb 6, 2026",
    tag: "Recognition",
    title: "Bob Frimet named to Payments 50 list for compliance leadership",
    summary:
      "Recognized for two decades of CAMS-led work shaping risk standards in fintech.",
  },
  {
    date: "Jan 19, 2026",
    tag: "Product",
    title: "POS & Reporting v3 ships with real-time multi-acquirer reconciliation",
    summary:
      "New dashboards reduce close-of-day operations from hours to minutes for finance teams.",
  },
  {
    date: "Dec 4, 2025",
    tag: "Compliance",
    title: "BEST achieves SOC 2 Type II for the fifth consecutive year",
    summary:
      "Full report available under NDA. No material exceptions reported.",
  },
];

export function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="News"
        title={
          <>
            What's new at <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">BEST.</span>
          </>
        }
        subtitle="Press, partnerships, product launches, and recognition."
      />

      <section className="relative pb-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <ul className="space-y-3">
            {NEWS.map((n, i) => (
              <motion.li
                key={n.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <a
                  href="#"
                  className="group relative block overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition hover:border-white/15 hover:bg-white/[0.04]"
                >
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
                    <span className="text-xs text-white/40">{n.date}</span>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/5 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-cyan-300 sm:ml-1">
                      {n.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white transition group-hover:text-cyan-200 md:text-2xl">
                    {n.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/55">{n.summary}</p>
                  <span className="absolute right-6 top-1/2 hidden -translate-y-1/2 items-center text-cyan-300 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100 md:flex">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
