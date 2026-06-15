"use client";

import { useLang } from "./LanguageProvider";

export function Footer() {
  const { t, lang, setLang } = useLang();
  const f = t.footer;

  return (
    <footer className="border-t-[3px] border-ink bg-ink pb-8 pt-14">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <a href="#hero" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border-[3px] border-white bg-lime font-display text-xl text-ink">
                VS
              </span>
              <span className="font-display text-xl text-white">
                VICTOR SANDOVAL
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              {f.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-14">
            {f.cols.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-lime">
                  {col.title}
                </h4>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.items.map((it) => (
                    <li key={it}>
                      <a
                        href="#"
                        className="text-sm text-white/60 transition-colors hover:text-white"
                      >
                        {it}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t-[3px] border-white/20 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/50">
            {f.rights}
          </p>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
            <button
              onClick={() => setLang("es")}
              className={lang === "es" ? "text-white" : "text-white/50"}
            >
              Español
            </button>
            <span className="text-white/50">·</span>
            <button
              onClick={() => setLang("en")}
              className={lang === "en" ? "text-white" : "text-white/50"}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
