"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { CARDS } from "@/lib/cards";
import { Doodle } from "@/components/doodles";

// Fixed handwriting-tilt "personality" per card (by CARDS index), kept stable
// across re-renders so the stack doesn't jitter on every flip.
const BASE_TILT = [-2.2, 1.6, -1.4, 2, -1.8, 1.2];

export type RecipeBoxHandle = {
  jumpTo: (id: string) => void;
};

export const RecipeBox = forwardRef<RecipeBoxHandle>(function RecipeBox(_props, ref) {
  const [order, setOrder] = useState<number[]>(CARDS.map((_, i) => i));
  const touchStartX = useRef<number | null>(null);

  function next() {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  }

  function prev() {
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
  }

  function jumpTo(id: string) {
    setOrder((prev) => {
      const idx = prev.findIndex((cardIdx) => CARDS[cardIdx].id === id);
      if (idx <= 0) return prev;
      return [...prev.slice(idx), ...prev.slice(0, idx)];
    });
  }

  useImperativeHandle(ref, () => ({ jumpTo }));

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -40) next();
    else if (dx > 40) prev();
    touchStartX.current = null;
  }

  const front = CARDS[order[0]];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-4">
      <div className="flex w-full items-end justify-between gap-4">
        <div>
          <p className="text-tab text-hearth">Kutija recepata</p>
          <h2 className="font-hand text-4xl text-foreground md:text-5xl">Prelistajte kartice</h2>
        </div>
        <div className="hidden font-label text-xs tracking-[var(--tracking-label)] text-muted-foreground sm:block">
          {String(order[0] + 1).padStart(2, "0")} / {String(CARDS.length).padStart(2, "0")}
        </div>
      </div>

      {/* Wooden box */}
      <div
        className="wood-grain relative w-full rounded-2xl border border-box-line p-6 md:p-10"
        style={{ boxShadow: "var(--box-inner-shadow)" }}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto]">
          {/* Card stage */}
          <div
            className="relative mx-auto aspect-[4/5] w-full max-w-md touch-pan-y select-none sm:aspect-[5/4] md:aspect-[4/5]"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="group"
            aria-roledescription="kutija recepata"
            aria-label={`Recept kartica: ${front.title}`}
          >
            {CARDS.map((card, cardIdx) => {
              const stackPos = order.indexOf(cardIdx);
              const visible = stackPos <= 3;
              const tilt = BASE_TILT[cardIdx] + stackPos * 0.5;
              const translateY = stackPos * 12;
              const translateX = (cardIdx % 2 === 0 ? -1 : 1) * stackPos * 5;
              const scale = 1 - stackPos * 0.045;
              const opacity = visible ? 1 - stackPos * 0.22 : 0;

              return (
                <article
                  key={card.id}
                  className="paper-grain absolute inset-0 flex flex-col justify-between rounded-xl border border-card-line bg-card p-6 text-card-foreground md:p-8"
                  style={{
                    transform: `translate(${translateX}px, ${translateY}px) rotate(${tilt}deg) scale(${scale})`,
                    opacity,
                    zIndex: CARDS.length - stackPos,
                    pointerEvents: stackPos === 0 ? "auto" : visible ? "auto" : "none",
                    boxShadow: "var(--card-shadow)",
                    transition:
                      "transform var(--duration-flip) var(--ease-toss), opacity var(--duration-flip) var(--ease-settle)",
                  }}
                  onClick={() => {
                    if (stackPos > 0) jumpTo(card.id);
                  }}
                  aria-hidden={stackPos !== 0}
                >
                  {/* punch holes, rolodex-style */}
                  <span className="absolute top-1/2 -left-2 h-3 w-3 -translate-y-6 rounded-full bg-box" />
                  <span className="absolute top-1/2 -left-2 h-3 w-3 translate-y-3 rounded-full bg-box" />

                  <div className="flex items-start justify-between gap-3">
                    <span className="text-tab text-muted-foreground">{card.kicker}</span>
                    <Doodle name={card.doodle} className="h-9 w-9 text-hearth-dim" />
                  </div>

                  <div>
                    <h3
                      className="font-hand leading-[0.95] text-ink"
                      style={{ fontSize: "var(--card-title-size)" }}
                    >
                      {card.title}
                    </h3>
                    <div className="mt-3 space-y-3 font-serif text-[1.05rem] leading-relaxed text-ink/85 md:text-[1.15rem]">
                      {card.body.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    {card.meta ? (
                      <a
                        href={`tel:${card.meta.replace(/\s+/g, "")}`}
                        className="font-label inline-block rotate-[-2deg] rounded-sm border border-dashed border-hearth px-3 py-1.5 text-xs tracking-[var(--tracking-label)] text-hearth"
                      >
                        {card.meta}
                      </a>
                    ) : (
                      <span />
                    )}
                    <span className="text-tab text-muted-foreground/70">stari nanini</span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Index tabs — recipe-box divider tabs */}
          <div className="flex flex-row flex-wrap gap-2 md:flex-col md:justify-center md:gap-3">
            {CARDS.map((card, i) => {
              const isFront = order[0] === i;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => jumpTo(card.id)}
                  aria-current={isFront ? "true" : undefined}
                  className={`text-tab rounded-md border px-3 py-2 text-left transition-colors duration-(--duration-base) md:rounded-l-md md:rounded-r-none ${
                    isFront
                      ? "border-hearth bg-hearth text-primary-foreground"
                      : "border-box-line text-muted-foreground hover:border-hearth/60 hover:text-foreground"
                  }`}
                >
                  {card.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Prev / next controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Prethodna kartica"
            className="font-label flex items-center gap-2 rounded-full border border-box-line px-5 py-2.5 text-xs tracking-[var(--tracking-label)] text-muted-foreground transition-colors hover:border-hearth hover:text-hearth"
          >
            ← natrag
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Sljedeća kartica"
            className="font-label flex items-center gap-2 rounded-full border border-hearth bg-hearth px-5 py-2.5 text-xs tracking-[var(--tracking-label)] text-primary-foreground transition-opacity hover:opacity-90"
          >
            sljedeća kartica →
          </button>
        </div>
      </div>
    </div>
  );
});
