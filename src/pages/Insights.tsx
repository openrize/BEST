import { motion } from "framer-motion";
import { PageHeader } from "../components/PageHeader";
import { Link, useRouter } from "../router";

const ARTICLES = [
  {
    slug: "tokenization-2026",
    category: "Compliance",
    title: "Tokenization in 2026: beyond PCI scope reduction",
    excerpt:
      "Why network tokens are becoming a strategic moat — and how issuers should think about provisioning at scale.",
    read: "8 min read",
    date: "Mar 4, 2026",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    slug: "donations-ux",
    category: "Product",
    title: "The new donor UX: friction is the conversion killer",
    excerpt:
      "Lessons from running thousands of giving flows: where micro-interactions move the needle on recurring donor LTV.",
    read: "6 min read",
    date: "Feb 21, 2026",
    accent: "from-rose-400 to-violet-500",
  },
  {
    slug: "embedded-wallets",
    category: "Engineering",
    title: "Embedded wallets without the operational sprawl",
    excerpt:
      "A reference architecture for stored-value, ledger integrity, and reconciliation when you go multi-tenant.",
    read: "11 min read",
    date: "Feb 9, 2026",
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    slug: "pos-reporting",
    category: "Operations",
    title: "POS reporting your finance team will actually love",
    excerpt:
      "What modern reconciliation looks like across multi-location, multi-acquirer environments.",
    read: "5 min read",
    date: "Jan 28, 2026",
    accent: "from-emerald-400 to-cyan-500",
  },
  {
    slug: "ai-risk",
    category: "Risk",
    title: "AI in transaction risk: signal, not noise",
    excerpt:
      "Cutting through the hype — what actually moved our false-positive rates in production.",
    read: "9 min read",
    date: "Jan 14, 2026",
    accent: "from-amber-400 to-rose-500",
  },
  {
    slug: "cams-perspective",
    category: "Compliance",
    title: "A CAMS perspective on payments compliance maturity",
    excerpt:
      "Bob Frimet on the real-world maturity stages every payments team passes through.",
    read: "7 min read",
    date: "Dec 30, 2025",
    accent: "from-cyan-400 to-violet-500",
  },
];

export function InsightsPage() {
  const { path } = useRouter();
  const slug = path.startsWith("/insights/") ? path.replace("/insights/", "") : null;
  const article = slug ? ARTICLES.find((a) => a.slug === slug) : null;

  if (article) return <ArticleView article={article} />;

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={
          <>
            Sharp thinking on <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">payments, risk, and craft.</span>
          </>
        }
        subtitle="Long-form analysis from the team building the next generation of money movement."
      />

      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {/* Featured */}
          <FeaturedArticle article={ARTICLES[0]} />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.slice(1).map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FeaturedArticle({ article }: { article: typeof ARTICLES[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <Link
        to={`/insights/${article.slug}`}
        className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a0e24] to-[#0b0820] p-8 md:p-12"
      >
        <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl transition group-hover:bg-cyan-500/40" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-grid opacity-20" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-cyan-300/80">
              <span>Featured</span>
              <span className="text-white/30">·</span>
              <span>{article.category}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
              {article.title}
            </h2>
            <p className="mt-4 max-w-xl text-white/60">{article.excerpt}</p>
            <div className="mt-6 flex items-center gap-4 text-xs text-white/50">
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.read}</span>
            </div>
          </div>
          <div className="relative">
            <div className={`mx-auto aspect-[4/3] max-w-sm rounded-2xl bg-gradient-to-br ${article.accent} p-6`}>
              <div className="flex h-full flex-col justify-between text-[#05060f]">
                <div className="text-[10px] font-bold tracking-widest opacity-80">BEST · INSIGHTS</div>
                <div className="font-display text-xl font-semibold leading-tight">{article.title}</div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ArticleCard({ article, index }: { article: typeof ARTICLES[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link
        to={`/insights/${article.slug}`}
        className="group block h-full overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] transition hover:border-white/15 hover:bg-white/[0.04]"
      >
        <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${article.accent}`}>
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute bottom-3 left-4 text-[10px] font-bold tracking-widest text-[#05060f]/80">
            BEST · INSIGHTS
          </div>
        </div>
        <div className="p-5">
          <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
            {article.category}
          </div>
          <h3 className="mt-2 font-display text-lg font-semibold leading-tight text-white transition group-hover:text-cyan-200">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-white/55">{article.excerpt}</p>
          <div className="mt-4 flex items-center justify-between text-xs text-white/40">
            <span>{article.date}</span>
            <span>{article.read}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ArticleView({ article }: { article: typeof ARTICLES[0] }) {
  return (
    <>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        subtitle={`${article.date} · ${article.read}`}
      />
      <article className="relative pb-24">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className={`mb-10 aspect-[16/9] overflow-hidden rounded-2xl bg-gradient-to-br ${article.accent}`}>
            <div className="h-full w-full bg-grid opacity-20" />
          </div>

          <div className="space-y-6 text-[16px] leading-[1.8] text-white/75">
            <p className="text-lg text-white/85">{article.excerpt}</p>
            <p>
              Modern payment infrastructure is a balancing act: ship velocity on one side, controls and auditability on
              the other. The teams that win are the ones who refuse to treat that as a tradeoff. They invest in
              composability, in observable systems, and in design choices that let compliance breathe alongside product.
            </p>
            <h2 className="pt-4 font-display text-2xl font-semibold text-white">The architecture in practice</h2>
            <p>
              At BEST, we run a unified ledger across cards, wallets, donations, and POS. That choice isn't a flex — it's
              what lets us reconcile in minutes, not days, and lets product teams ship confidently across surfaces.
            </p>
            <blockquote className="border-l-2 border-cyan-300 pl-5 text-white/85 italic">
              "If you can't reconcile it, you can't trust it. If you can't trust it, you can't scale it."
            </blockquote>
            <p>
              The teams operating at the frontier treat compliance as a product surface, not an afterthought. Tokenization,
              real-time decisioning, and unified reporting aren't features — they're the substrate.
            </p>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-6">
            <Link to="/insights" className="text-sm text-cyan-300 hover:underline">
              ← All insights
            </Link>
            <Link to="/contact" className="text-sm text-white/70 hover:text-white">
              Want to talk shop? →
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
