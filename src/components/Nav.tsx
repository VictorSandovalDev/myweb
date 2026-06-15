"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { Marquee } from "./Marquee";

export function Nav() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);

  const topItems =
    lang === "es"
      ? ["DISPONIBLE PARA NUEVOS PROYECTOS", "IA", "AUTOMATIZACIÓN", "SOFTWARE A MEDIDA"]
      : ["AVAILABLE FOR NEW PROJECTS", "AI", "AUTOMATION", "CUSTOM SOFTWARE"];

  return (
    <header className="sticky top-0 z-50">
      <Marquee
        items={topItems}
        bg="var(--color-ink)"
        duration="24s"
        className="py-2.5 text-lime [&_.font-display]:text-sm [&_.font-display]:font-bold [&_.font-display]:tracking-wide"
      />
      <nav className="flex items-center justify-between border-b-[3px] border-ink bg-paper px-5 py-3.5 md:px-10">
        <a href="#hero" className="flex items-center gap-3">
          <span className="nb-border grid h-10 w-10 place-items-center bg-lime font-display text-xl text-ink md:h-11 md:w-11">
            VS
          </span>
          <span className="font-display text-lg text-ink md:text-xl">
            <span className="md:hidden">V. SANDOVAL</span>
            <span className="hidden md:inline">VICTOR SANDOVAL</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {t.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:text-violet"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 text-sm sm:flex">
            {(["es", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`uppercase transition-colors ${
                  lang === l ? "font-extrabold text-ink" : "font-semibold text-ink/40"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href="#contacto"
            className="nb-border nb-shadow-sm nb-press hidden bg-pink px-5 py-2.5 text-sm font-extrabold uppercase text-white sm:block"
          >
            {t.nav.cta} ↗
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            className="nb-border grid h-10 w-10 place-items-center bg-pink text-white lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden border-b-[3px] border-ink bg-paper lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 pb-5 pt-1">
              {t.nav.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b-2 border-ink/15 py-3 text-base font-bold uppercase text-ink"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="nb-border nb-shadow-sm mt-4 bg-lime px-5 py-3 text-center font-extrabold uppercase text-ink"
              >
                {t.nav.cta} ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
