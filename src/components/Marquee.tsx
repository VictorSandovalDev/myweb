"use client";

export function Marquee({
  items,
  bg,
  className = "",
  duration = "30s",
  star = "✺",
  starColors = ["var(--color-lime)", "var(--color-pink)", "var(--color-cyan)"],
}: {
  items: string[];
  bg: string;
  className?: string;
  duration?: string;
  star?: string;
  starColors?: string[];
}) {
  const seq = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`group flex overflow-hidden ${className}`}
      style={{ background: bg }}
    >
      <div
        className="animate-marquee flex shrink-0 items-center gap-5 whitespace-nowrap pr-5"
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {seq.map((word, i) => (
          <span key={i} className="flex items-center gap-5">
            <span className="font-display text-2xl md:text-3xl">{word}</span>
            <span style={{ color: starColors[i % starColors.length] }}>
              {star}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
