"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  MessageCircle,
  Mail,
  ArrowUpRight,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./motion";

const icons: Record<string, LucideIcon> = { Calendar, MessageCircle, Mail };
const wayBg = ["bg-violet", "bg-pink", "bg-cyan"];

export function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contacto"
      className="border-t-[3px] border-ink bg-lime py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 md:px-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <Reveal>
            <span className="inline-block bg-ink px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-lime">
              {c.tag}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl text-ink md:text-6xl">
              {c.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/80">
              {c.subtitle}
            </p>
          </Reveal>

          <div className="mt-7 flex flex-col gap-3.5">
            {c.ways.map((w, i) => {
              const Icon = icons[w.icon] ?? Mail;
              return (
                <Reveal key={w.title} delay={0.15 + i * 0.07}>
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener"
                    className="nb-border nb-shadow-sm nb-press flex items-center gap-4 bg-paper p-3.5"
                  >
                    <span
                      className={`nb-border grid h-11 w-11 shrink-0 place-items-center ${wayBg[i % wayBg.length]}`}
                    >
                      <Icon size={20} strokeWidth={2.4} className="text-ink" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-extrabold uppercase text-ink">
                        {w.title}
                      </span>
                      <span className="block text-sm text-ink/60">{w.sub}</span>
                    </span>
                    <span className="text-xl font-extrabold text-ink">→</span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="nb-border-4 nb-shadow-lg bg-paper p-7 md:p-8"
          >
            <h3 className="font-display text-2xl text-ink md:text-3xl">
              {c.form.title}
            </h3>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 py-10 text-center"
              >
                <CheckCircle2 size={48} strokeWidth={2.4} className="text-violet" />
                <p className="text-lg font-bold text-ink">{c.form.sent}</p>
              </motion.div>
            ) : (
              <div className="mt-5 flex flex-col gap-4">
                {c.form.fields.map((f) => (
                  <label key={f.label} className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-ink">
                      {f.label}
                    </span>
                    {"area" in f && f.area ? (
                      <textarea
                        required
                        rows={3}
                        placeholder={f.placeholder}
                        className="nb-border resize-none bg-white px-4 py-3 text-[15px] text-ink outline-none placeholder:text-ink/40 focus:bg-lime/20"
                      />
                    ) : (
                      <input
                        required
                        type={f.label.toLowerCase().includes("mail") ? "email" : "text"}
                        placeholder={f.placeholder}
                        className="nb-border bg-white px-4 py-3 text-[15px] text-ink outline-none placeholder:text-ink/40 focus:bg-lime/20"
                      />
                    )}
                  </label>
                ))}
                <button
                  type="submit"
                  className="nb-border nb-shadow nb-press mt-2 inline-flex items-center justify-center gap-2 bg-pink px-6 py-4 font-extrabold uppercase text-white"
                >
                  {c.form.submit}
                  <ArrowUpRight size={18} strokeWidth={2.6} />
                </button>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
