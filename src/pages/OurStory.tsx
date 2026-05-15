import { motion } from "framer-motion";
import { PageHeader } from "../components/PageHeader";
import { Link } from "../router";

const TIMELINE = [
  {
    year: "2003",
    title: "Foundations in Payments",
    desc: "Early work in card processing and acquiring infrastructure across regional rails.",
  },
  {
    year: "2009",
    title: "Compliance-First Pivot",
    desc: "Bob Frimet earns CAMS certification; risk & AML become the firm's discipline.",
  },
  {
    year: "2014",
    title: "Card Issuance Platform",
    desc: "Launched the first iteration of the white-label card issuance stack.",
  },
  {
    year: "2018",
    title: "Donations & Wallets",
    desc: "Expanded into nonprofit giving and stored-value digital wallets.",
  },
  {
    year: "2022",
    title: "Unified Platform",
    desc: "Modernized to a single API surface across cards, wallets, donations, and POS.",
  },
  {
    year: "2026",
    title: "Convergence",
    desc: "BEST becomes the operating system for compliant, modular payments.",
  },
];

export function OurStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title={
          <>
            Built on <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">two decades</span>{" "}
            of payment expertise.
          </>
        }
        subtitle="From early acquiring infrastructure to a unified, compliance-first platform — BEST exists because money movement deserves both craft and conscience."
      />

      {/* Mission */}
      <section className="relative py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 md:px-8">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">Mission</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Make compliant payments feel effortless.
            </h2>
            <p className="mt-4 text-white/60">
              We believe the next decade of fintech belongs to teams that can ship fast{" "}
              <em>without</em> compromising risk, controls, or auditability. BEST is built for those teams.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { v: "20+", l: "Years in payments" },
              { v: "$4.2B+", l: "Volume processed" },
              { v: "12M+", l: "Active end-users" },
              { v: "0", l: "Material breaches" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl p-5">
                <div className="font-display text-3xl font-semibold text-white">
                  <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                    {s.v}
                  </span>
                </div>
                <div className="mt-1 text-sm text-white/55">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center">
            <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">Leadership</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Operators with scars and certifications.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <LeaderCard
              name="Bob Frimet"
              role="Founder · CCO"
              creds="CAMS · BSA"
              bio="Two decades architecting compliant payment programs. Bob leads risk strategy with hard-won discipline — the rare combination of operator and compliance officer."
              accent="from-cyan-400 to-blue-500"
              featured
            />
            <LeaderCard
              name="Maya Singh"
              role="Chief Product Officer"
              creds="ex-Marqeta"
              bio="Builds the modular product surfaces that make BEST feel like one platform — from card programs to embedded wallets."
              accent="from-violet-400 to-fuchsia-500"
            />
            <LeaderCard
              name="Daniel Reyes"
              role="Chief Technology Officer"
              creds="ex-Stripe"
              bio="Owns the unified ledger, real-time decisioning, and the platform's 99.99% reliability story."
              accent="from-emerald-400 to-cyan-500"
            />
          </div>
        </div>
      </section>

      {/* Timeline (dark version) */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 max-w-2xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">Timeline</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Twenty years, one through-line.
            </h2>
          </div>

          <div className="relative">
            {/* Center vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/0 via-cyan-400/50 to-violet-500/0 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-10">
              {TIMELINE.map((t, i) => (
                <TimelineItem key={t.year} item={t} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function LeaderCard({
  name,
  role,
  creds,
  bio,
  accent,
  featured,
}: {
  name: string;
  role: string;
  creds: string;
  bio: string;
  accent: string;
  featured?: boolean;
}) {
  const initials = name.split(" ").map((n) => n[0]).join("");
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/20 ${
        featured ? "md:row-span-1" : ""
      }`}
    >
      {featured && (
        <span className="absolute right-5 top-5 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-2 py-0.5 text-[10px] font-medium tracking-widest text-cyan-300">
          FOUNDER
        </span>
      )}
      <div className={`grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br ${accent} font-display text-2xl font-bold text-[#05060f]`}>
        {initials}
      </div>
      <div className="mt-5">
        <div className="font-display text-xl font-semibold text-white">{name}</div>
        <div className="mt-0.5 text-sm text-white/55">
          {role} · <span className="text-cyan-300">{creds}</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-white/60">{bio}</p>
      </div>
    </motion.div>
  );
}

function TimelineItem({
  item,
  index,
}: {
  item: { year: string; title: string; desc: string };
  index: number;
}) {
  const isLeft = index % 2 === 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-12 md:grid md:grid-cols-2 md:gap-12 md:pl-0"
    >
      {/* Node */}
      <div className="absolute left-2 top-2 md:left-1/2 md:top-3 md:-translate-x-1/2">
        <div className="relative grid h-5 w-5 place-items-center">
          <span className="absolute h-5 w-5 animate-ping rounded-full bg-cyan-400/30" />
          <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-cyan-300 to-violet-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]" />
        </div>
      </div>

      {/* Content */}
      <div className={`md:col-span-1 ${isLeft ? "md:pr-10 md:text-right" : "md:order-2 md:pl-10"}`}>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-[0.22em] text-cyan-300/80">
          {item.year}
        </div>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white">{item.title}</h3>
        <p className="mt-2 max-w-md text-sm text-white/55 md:max-w-none">
          {item.desc}
        </p>
      </div>

      {/* Visual side */}
      <div className={`mt-4 md:mt-0 ${isLeft ? "md:order-2 md:pl-10" : "md:pr-10"}`}>
        <div className="glass relative overflow-hidden rounded-2xl p-5">
          <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" />
          <div className="text-[10px] uppercase tracking-widest text-white/40">Milestone</div>
          <div className="mt-2 font-display text-xl text-white">{item.title}</div>
          <div className="mt-3 h-px w-full bg-gradient-to-r from-cyan-400/40 via-violet-400/30 to-transparent" />
          <div className="mt-3 flex justify-between text-[11px] text-white/45">
            <span>BEST · {item.year}</span>
            <Link to="/insights" className="text-cyan-300 hover:underline">
              Read more →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
