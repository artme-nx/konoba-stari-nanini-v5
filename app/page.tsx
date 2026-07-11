"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteHeader } from "@/components/site-header";
import { RecipeBox, type RecipeBoxHandle } from "@/components/recipe-box";
import { Doodle } from "@/components/doodles";

gsap.registerPlugin(ScrollTrigger);

const PHONE = "+385 22 448 105";
const PHONE_TEL = "+38522448105";

export default function Home() {
  const boxRef = useRef<RecipeBoxHandle>(null);

  // Gentle entrance for the intro strip + a scroll-triggered reveal for the
  // island facts strip further down the page (Lenis drives the scroll itself
  // via components/smooth-scroll.tsx in the root layout).
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-intro]", {
          autoAlpha: 0,
          y: 18,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
        });
        gsap.from("[data-reveal]", {
          autoAlpha: 0,
          y: 28,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-reveal]",
            start: "top 85%",
            once: true,
          },
        });
      });
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <main id="pocetak" className="flex w-full flex-col bg-background">
      <SiteHeader onJump={(id) => boxRef.current?.jumpTo(id)} />

      {/* Intro strip */}
      <section className="mx-auto w-full max-w-5xl px-4 pt-14 pb-10 text-center md:pt-20">
        <p data-intro className="text-tab text-hearth">
          Prvić Luka · otok Prvić
        </p>
        <h1
          data-intro
          className="font-hand mt-3 text-[clamp(2.6rem,9vw,5.5rem)] leading-[0.95] text-foreground"
        >
          Konoba Stari Nanini
        </h1>
        <p data-intro className="mx-auto mt-5 max-w-xl font-serif text-lg text-muted-foreground italic">
          Recepti starih nanini, čuvani rukom pisani u kamenoj kući iznad mola —
          prelistajte kutiju kao da ste u bakinoj kuhinji.
        </p>
      </section>

      <RecipeBox ref={boxRef} />

      {/* Island facts strip */}
      <section
        data-reveal
        className="mx-auto mt-24 flex w-full max-w-5xl flex-col items-center gap-6 border-y border-border px-4 py-14 text-center md:flex-row md:justify-between md:text-left"
      >
        <Doodle name="boat" className="h-14 w-14 shrink-0 text-adriatic" />
        <p className="font-serif text-lg leading-relaxed text-muted-foreground md:max-w-2xl">
          Otok Prvić nema nijednog automobila — do konobe se stiže pješice ili
          brodom. Naziva se i Faustovim otokom, po Faustu Vrančiću koji je ovdje
          proveo djetinjstvo i ovdje je pokopan.
        </p>
      </section>

      {/* Footer */}
      <footer className="mt-auto flex w-full flex-col items-center gap-3 px-4 py-10 text-center">
        <span className="font-hand text-2xl text-foreground">Stari Nanini</span>
        <a
          href={`tel:${PHONE_TEL}`}
          className="text-tab text-hearth transition-colors hover:text-foreground"
        >
          {PHONE}
        </a>
        <span className="text-tab text-muted-foreground">
          Prvić Luka, otok Prvić — Šibensko-kninska županija
        </span>
        <span className="font-label mt-4 text-[0.65rem] tracking-[var(--tracking-label)] text-muted-foreground/60">
          © {new Date().getFullYear()} Konoba Stari Nanini
        </span>
      </footer>
    </main>
  );
}
