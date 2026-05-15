import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote:
      "BEST replaced three vendors with one platform. Our reconciliation went from a 4-hour nightly job to a real-time dashboard.",
    name: "Priya Natarajan",
    role: "VP Finance, Northwind Pay",
    initials: "PN",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    quote:
      "We launched a branded card program in 19 days. The compliance posture alone was worth the switch.",
    name: "Marcus Lee",
    role: "Head of Product, Lattice Capital",
    initials: "ML",
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    quote:
      "On our biggest giving day we processed $4.2M in 36 hours with zero downtime. The donor UX did the rest.",
    name: "Elena Marquez",
    role: "CTO, Hope Foundation",
    initials: "EM",
    accent: "from-emerald-400 to-cyan-500",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
            <span className="h-1 w-1 rounded-full bg-cyan-300" />
            Operators trust BEST
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Built with the teams shipping{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
              real money movement.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-7 transition hover:border-white/20"
            >
              <span
                className={`pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${t.accent} opacity-0 blur-3xl transition duration-700 group-hover:opacity-30`}
              />

              <div>
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7 text-cyan-300/70"
                  fill="currentColor"
                >
                  <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v3l4-3V9a2 2 0 0 0-2-2zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v3l4-3V9a2 2 0 0 0-2-2z" />
                </svg>

                <blockquote className="mt-5 text-[15px] leading-relaxed text-white/80">
                  "{t.quote}"
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${t.accent} font-display text-sm font-bold text-[#05060f]`}
                >
                  {t.initials}
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
