"use client";

import { Sparkle, Diamond } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { Reveal, StaggerGroup, StaggerItem } from "./motion";

const accents = ["bg-lime", "bg-cyan"];
const symbols = [Sparkle, Diamond];

export function Services() {
  const { t } = useLang();
  const s = t.services;

  return (
    <section
      id="servicios"
      className="border-t-[3px] border-ink bg-violet py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="nb-border inline-block bg-lime px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
                {s.tag}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-4xl text-white md:text-6xl">
                {s.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-white/90">
              {s.intro}
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="mt-10 grid gap-7 md:grid-cols-2">
          {s.cards.map((card, ci) => {
            const Icon = symbols[ci % symbols.length];
            return (
              <StaggerItem key={card.title}>
                <div className="nb-border-4 nb-shadow-lg nb-press flex h-full flex-col items-start gap-5 bg-paper p-7 md:p-9">
                  <span
                    className={`nb-border grid h-16 w-16 place-items-center ${accents[ci % accents.length]}`}
                  >
                    <Icon size={28} strokeWidth={2.4} className="text-ink" />
                  </span>
                  <h3 className="font-display text-3xl text-ink md:text-4xl">
                    {card.title}
                  </h3>
                  <p className="text-base leading-relaxed text-ink/80">
                    {card.desc}
                  </p>
                  <ul className="mt-1 w-full">
                    {card.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-center gap-3 border-t-2 border-ink py-3"
                      >
                        <span className="font-extrabold text-ink">→</span>
                        <span className="text-sm font-semibold text-ink">
                          {it}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
