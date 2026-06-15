"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { Counter } from "./motion";

const easeOut = [0.22, 1, 0.36, 1] as const;

const lineColors = ["text-white", "text-lime", "text-pink"];
const statStyles = [
  { bg: "bg-violet", fg: "text-white" },
  { bg: "bg-pink", fg: "text-white" },
  { bg: "bg-cyan", fg: "text-ink" },
  { bg: "bg-lime", fg: "text-ink" },
];

export function Hero() {
  const { t } = useLang();
  const h = t.hero;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-ink">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-10 md:pb-20 md:pt-14"
      >
        <motion.div
          variants={item}
          initial={{ rotate: -2 }}
          className="nb-border nb-shadow-sm inline-flex -rotate-2 items-center gap-2 bg-lime px-4 py-2"
        >
          <span className="text-sm font-extrabold uppercase tracking-wide text-ink">
            ✺ {h.eyebrow}
          </span>
        </motion.div>

        <h1 className="mt-6 font-display text-[clamp(2.1rem,7.7vw,7.4rem)] text-white">
          {h.title.map((line, i) => (
            <motion.span
              key={i}
              variants={item}
              className={`block ${lineColors[i % lineColors.length]}`}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
        >
          {h.subtitle}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-col gap-3.5 sm:flex-row"
        >
          <a
            href="#contacto"
            className="nb-border nb-shadow nb-press inline-flex items-center justify-center gap-2 bg-lime px-7 py-4 text-base font-extrabold uppercase text-ink"
          >
            {h.ctaPrimary}
            <ArrowUpRight size={20} strokeWidth={2.6} />
          </a>
          <a
            href="https://wa.me/573000000000"
            target="_blank"
            rel="noopener"
            className="nb-border nb-shadow nb-press inline-flex items-center justify-center gap-2 bg-white px-7 py-4 text-base font-extrabold uppercase text-ink"
          >
            {h.ctaSecondary}
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-12 grid grid-cols-2 gap-3.5 md:grid-cols-4"
        >
          {h.stats.map((s, i) => {
            const st = statStyles[i % statStyles.length];
            return (
              <div key={i} className={`nb-border ${st.bg} px-4 py-4`}>
                <div className={`font-display text-3xl md:text-4xl ${st.fg}`}>
                  {"text" in s && s.text ? (
                    s.text
                  ) : (
                    <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                  )}
                </div>
                <p
                  className={`mt-1 text-[11px] font-bold uppercase leading-tight ${st.fg}`}
                >
                  {s.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
