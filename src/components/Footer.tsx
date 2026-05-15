import { Link } from "../router";
import { Logo } from "./Navigation";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-gradient-to-b from-transparent to-[#03040a] pt-20">
      <div className="mx-auto max-w-7xl px-5 pb-12 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <Logo />
              <div className="leading-tight">
                <div className="text-[15px] font-semibold tracking-tight text-white">BEST</div>
                <div className="-mt-0.5 text-[10px] font-medium tracking-[0.18em] text-cyan-300/80">
                  FINANCIAL TECH
                </div>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm text-white/55">
              Where payment solutions converge. Built on experience, driven by agility, ready for any scale.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[
                { l: "PCI-DSS L1" },
                { l: "SOC 2" },
                { l: "BSA / AML" },
              ].map((b) => (
                <span
                  key={b.l}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-widest text-white/65"
                >
                  {b.l}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <FooterCol
              title="Products"
              links={[
                ["Custom Cards", "/products/custom-cards"],
                ["Donations", "/products/donations"],
                ["Digital Wallets", "/products/wallets"],
                ["POS & Reporting", "/products/pos"],
              ]}
            />
            <FooterCol
              title="Company"
              links={[
                ["Our Story", "/our-story"],
                ["Insights", "/insights"],
                ["News", "/news"],
                ["Contact", "/contact"],
              ]}
            />
            <FooterCol
              title="Legal"
              links={[
                ["Privacy", "/legal/privacy"],
                ["Terms", "/legal/terms"],
                ["Security", "/legal/security"],
                ["Compliance", "/legal/compliance"],
              ]}
            />
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-6 text-xs text-white/40 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} BEST Financial Technologies. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">X</a>
            <a href="#" className="hover:text-white">YouTube</a>
          </div>
        </div>
      </div>

      {/* Big logotype */}
      <div className="relative overflow-hidden">
        <div
          className="select-none whitespace-nowrap text-center font-display text-[20vw] font-bold leading-none tracking-tighter"
          style={{
            background:
              "linear-gradient(180deg, rgba(34,211,238,0.18), rgba(139,92,246,0.05) 80%, transparent)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          BEST · FINTECH
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">{title}</div>
      <ul className="mt-4 space-y-2.5">
        {links.map(([label, to]) => (
          <li key={to}>
            <Link to={to} className="text-sm text-white/65 transition hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
