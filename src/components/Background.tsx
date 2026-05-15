export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#0b1030_0%,_#05060f_55%,_#03040a_100%)]" />
      {/* Grid */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-60" />
      {/* Aurora orbs */}
      <div className="aurora-1 absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="aurora-2 absolute top-1/3 -right-40 h-[620px] w-[620px] rounded-full bg-violet-600/25 blur-[140px]" />
      <div className="aurora-1 absolute bottom-0 left-1/3 h-[440px] w-[440px] rounded-full bg-blue-600/20 blur-[120px]" />
      {/* Noise */}
      <div className="absolute inset-0 noise" />
    </div>
  );
}

export function FloatingParticles() {
  // SVG particle dots
  const dots = Array.from({ length: 28 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const size = 2 + ((i * 7) % 4);
        const delay = (i * 0.27) % 6;
        const dur = 6 + ((i * 3) % 8);
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              background:
                i % 3 === 0
                  ? "rgba(34,211,238,0.7)"
                  : i % 3 === 1
                  ? "rgba(139,92,246,0.7)"
                  : "rgba(255,255,255,0.6)",
              boxShadow: "0 0 10px currentColor",
              color:
                i % 3 === 0
                  ? "rgba(34,211,238,0.6)"
                  : i % 3 === 1
                  ? "rgba(139,92,246,0.6)"
                  : "rgba(255,255,255,0.5)",
              animation: `float-slow ${dur}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}
