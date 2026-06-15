"use client";

import { useLang } from "./LanguageProvider";
import { Reveal, StaggerGroup, StaggerItem } from "./motion";

const styles = [
  { bg: "bg-lime", fg: "text-ink", sub: "text-ink/70" },
  { bg: "bg-violet", fg: "text-white", sub: "text-white/70" },
  { bg: "bg-pink", fg: "text-white", sub: "text-white/75" },
  { bg: "bg-cyan", fg: "text-ink", sub: "text-ink/70" },
];

export function Projects() {
  const { t } = useLang();
  const p = t.projects;

  return (
    <section
      id="proyectos"
      className="border-t-[3px] border-ink bg-paper py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <Reveal>
          <span className="nb-border inline-block bg-pink px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-white">
            {p.tag}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl text-ink md:text-6xl">
            {p.title}
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-7 sm:grid-cols-2">
          {p.items.map((item, i) => {
            const st = styles[i % styles.length];
            return (
              <StaggerItem key={item.name}>
                <a
                  href="#contacto"
                  className={`nb-border-4 nb-shadow-lg nb-press flex h-full flex-col items-start gap-4 p-7 ${st.bg}`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="bg-ink px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-white">
                      {item.cat}
                    </span>
                    <span className="nb-border grid h-11 w-11 place-items-center bg-white text-xl font-extrabold text-ink">
                      ↗
                    </span>
                  </div>
                  <h3 className={`font-display text-4xl ${st.fg}`}>
                    {item.name}
                  </h3>
                  <p className={`text-sm font-medium leading-relaxed ${st.sub}`}>
                    {item.desc}
                  </p>
                </a>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
