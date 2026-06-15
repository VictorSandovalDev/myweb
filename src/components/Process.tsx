"use client";

import { useLang } from "./LanguageProvider";
import { Reveal, StaggerGroup, StaggerItem } from "./motion";

const numBg = ["bg-lime", "bg-pink", "bg-violet", "bg-cyan"];

export function Process() {
  const { t } = useLang();
  const p = t.process;

  return (
    <section
      id="proceso"
      className="border-t-[3px] border-ink bg-ink py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <Reveal>
          <span className="nb-border inline-block bg-cyan px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
            {p.tag}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl text-white md:text-6xl">
            {p.title}
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((step, i) => (
            <StaggerItem key={step.num}>
              <div className="flex gap-4 lg:flex-col">
                <span
                  className={`nb-border nb-shadow-white grid h-14 w-14 shrink-0 place-items-center font-display text-2xl text-ink ${numBg[i % numBg.length]}`}
                >
                  {step.num}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {step.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
