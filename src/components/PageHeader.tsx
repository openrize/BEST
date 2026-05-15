import { motion } from "framer-motion";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="pointer-events-none absolute inset-x-0 top-20 mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
            <span className="h-1 w-1 rounded-full bg-cyan-300" />
            {eyebrow}
          </div>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/60 md:text-lg">{subtitle}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
