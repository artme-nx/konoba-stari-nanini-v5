"use client";

import { useEffect, useState } from "react";
import { CARDS } from "@/lib/cards";

const PHONE = "+385 22 448 105";
const PHONE_TEL = "+38522448105";

/**
 * Slim top bar + hamburger. The mobile overlay is rendered as a SIBLING of
 * <header> (both returned from a top-level fragment), never nested inside
 * it — a header with backdrop-blur creates a new containing block, which
 * would otherwise clip a `position: fixed` descendant to the header's own
 * small box instead of the viewport. Keeping them siblings avoids that.
 */
export function SiteHeader({ onJump }: { onJump: (id: string) => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border/70 bg-background/95 px-5 py-3 md:px-10">
        <a href="#pocetak" className="font-hand text-2xl tracking-[var(--tracking-hand)] text-foreground md:text-3xl">
          Stari Nanini
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {CARDS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onJump(c.id)}
              className="text-tab text-muted-foreground transition-colors duration-(--duration-micro) hover:text-hearth"
            >
              {c.tab}
            </button>
          ))}
          <a
            href={`tel:${PHONE_TEL}`}
            className="text-tab rounded-full border border-hearth/60 px-4 py-2 text-hearth transition-colors duration-(--duration-micro) hover:bg-hearth hover:text-primary-foreground"
          >
            {PHONE}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label="Otvori navigaciju"
          className="flex flex-col gap-1.5 p-2 md:hidden"
        >
          <span className="block h-px w-6 bg-foreground" />
          <span className="block h-px w-6 bg-foreground" />
          <span className="block h-px w-6 bg-foreground" />
        </button>
      </header>

      {/* Mobile overlay — sibling of <header>, fixed to the true viewport */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background md:hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <span className="font-hand text-2xl text-foreground">Stari Nanini</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Zatvori navigaciju"
              className="p-2 text-2xl leading-none text-foreground"
            >
              &times;
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-start justify-center gap-5 px-8">
            {CARDS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  onJump(c.id);
                  setOpen(false);
                }}
                className="font-hand text-4xl text-foreground transition-colors hover:text-hearth"
              >
                <span className="font-label mr-3 align-top text-sm text-muted-foreground">
                  0{i + 1}
                </span>
                {c.tab}
              </button>
            ))}
          </nav>
          <a
            href={`tel:${PHONE_TEL}`}
            className="font-label border-t border-border px-8 py-6 text-sm tracking-[var(--tracking-label)] text-hearth"
          >
            {PHONE}
          </a>
        </div>
      )}
    </>
  );
}
