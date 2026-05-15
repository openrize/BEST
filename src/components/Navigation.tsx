import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useRouter } from "../router";

type MenuKey = "about" | "products" | null;

const aboutLinks = [
  { label: "Our Story", to: "/our-story", desc: "How BEST was built — leadership, mission, and milestones." },
  { label: "Insights", to: "/insights", desc: "Industry analysis on payments, compliance, and risk." },
  { label: "News", to: "/news", desc: "Latest press releases and company updates." },
];

const productLinks = [
  {
    label: "Custom Card Programs",
    to: "/products/custom-cards",
    desc: "Branded debit, prepaid, and corporate card issuance.",
    icon: "card",
  },
  {
    label: "Donation Platforms",
    to: "/products/donations",
    desc: "Frictionless giving with full compliance and reporting.",
    icon: "heart",
  },
  {
    label: "Digital Wallets",
    to: "/products/wallets",
    desc: "Tokenized wallets for consumer and B2B ecosystems.",
    icon: "wallet",
  },
  {
    label: "POS & Reporting Systems",
    to: "/products/pos",
    desc: "Modern point-of-sale with real-time analytics.",
    icon: "chart",
  },
];

function ProductIcon({ name }: { name: string }) {
  const c = "h-5 w-5";
  switch (name) {
    case "card":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2.5 10h19" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 15h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c}>
          <path
            d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wallet":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c}>
          <rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 10h12a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14" cy="12" r="1" fill="currentColor" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={c}>
          <path d="M4 19h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="6" y="11" width="3" height="6" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="7" width="3" height="10" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="16" y="13" width="3" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
  return null;
}

export function Navigation() {
  const [open, setOpen] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpen(null);
  }, [path]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "backdrop-blur-xl bg-[#05060f]/70 border-b border-white/5" : ""
      }`}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <Logo />
          <div className="leading-tight">
            <div className="text-[15px] font-semibold tracking-tight text-white">BEST</div>
            <div className="-mt-0.5 text-[10px] font-medium tracking-[0.18em] text-cyan-300/80">
              FINANCIAL TECH
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavTrigger
            label="About"
            active={open === "about"}
            onEnter={() => setOpen("about")}
          />
          <NavTrigger
            label="Products"
            active={open === "products"}
            onEnter={() => setOpen("products")}
          />
          <Link
            to="/contact"
            className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:text-white"
            onClick={() => setOpen(null)}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden md:block">
          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            <span className="absolute inset-0 -z-0 bg-gradient-to-r from-cyan-500/0 via-cyan-400/20 to-violet-500/0 opacity-0 transition group-hover:opacity-100" />
            <span className="relative">Talk to Sales</span>
            <svg viewBox="0 0 24 24" className="relative h-4 w-4 transition group-hover:translate-x-0.5" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Mobile button */}
        <button
          aria-label="Menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 md:hidden"
          onClick={() => setMobileOpen((s) => !s)}
        >
          <div className="flex h-3 w-5 flex-col justify-between">
            <span className={`h-0.5 w-full bg-white transition ${mobileOpen ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-full bg-white transition ${mobileOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block"
          >
            <div className="mx-auto max-w-7xl px-8 pb-8">
              <div className="glass relative overflow-hidden rounded-3xl p-7">
                <div className="pointer-events-none absolute -top-20 left-10 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
                {open === "about" ? (
                  <AboutMenu />
                ) : (
                  <ProductsMenu />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-white/5 bg-[#05060f]/95 backdrop-blur-xl"
          >
            <div className="space-y-6 px-5 py-6">
              <MobileGroup title="About" items={aboutLinks} />
              <MobileGroup title="Products" items={productLinks} />
              <Link
                to="/contact"
                className="block rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-center text-sm font-semibold text-black"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavTrigger({
  label,
  active,
  onEnter,
}: {
  label: string;
  active: boolean;
  onEnter: () => void;
}) {
  return (
    <button
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className={`group relative rounded-full px-4 py-2 text-sm transition ${
        active ? "text-white" : "text-white/70 hover:text-white"
      }`}
    >
      {label}
      <span
        className={`absolute inset-x-3 bottom-1 h-px origin-left bg-gradient-to-r from-cyan-400 to-violet-500 transition-transform ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </button>
  );
}

function AboutMenu() {
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
      <div>
        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">About BEST</div>
        <h3 className="mt-3 text-2xl font-semibold text-white">
          A team built around <span className="text-cyan-300">trust</span>, compliance, and craft.
        </h3>
        <p className="mt-3 max-w-md text-sm text-white/60">
          Two decades of payment infrastructure expertise — engineered for the next generation of money movement.
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-1">
        {aboutLinks.map((l, i) => (
          <Link
            key={l.to}
            to={l.to}
            className="group relative flex items-start justify-between gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.05]"
          >
            <div>
              <div className="text-[15px] font-medium text-white">{l.label}</div>
              <div className="mt-1 text-xs text-white/55">{l.desc}</div>
            </div>
            <span
              className="mt-1 grid h-7 w-7 place-items-center rounded-full border border-white/10 text-cyan-300 transition group-hover:border-cyan-300/50 group-hover:bg-cyan-300/10"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ProductsMenu() {
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
      <div>
        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">Product Suite</div>
        <h3 className="mt-3 text-2xl font-semibold text-white">
          One platform. <br />
          <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
            Every payment surface.
          </span>
        </h3>
        <p className="mt-3 max-w-xs text-sm text-white/60">
          Modular building blocks for cards, wallets, donations, and POS — wired into a single compliant rail.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {productLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group relative flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition hover:border-violet-300/30 hover:bg-white/[0.05]"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-cyan-300 transition group-hover:text-white">
              <ProductIcon name={l.icon} />
            </span>
            <div className="min-w-0">
              <div className="text-[15px] font-medium text-white">{l.label}</div>
              <div className="mt-1 line-clamp-2 text-xs text-white/55">{l.desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function MobileGroup({
  title,
  items,
}: {
  title: string;
  items: { label: string; to: string; desc: string }[];
}) {
  return (
    <div>
      <div className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">{title}</div>
      <div className="space-y-1.5">
        {items.map((i) => (
          <Link
            key={i.to}
            to={i.to}
            className="block rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-white"
          >
            {i.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Logo() {
  return (
    <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#05060f]" fill="none">
        <path d="M5 5h9a4 4 0 0 1 0 8H5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M5 11h10a4 4 0 0 1 0 8H5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
