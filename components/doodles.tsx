type DoodleProps = {
  className?: string;
};

/**
 * Hand-sketched line-art doodles, in the spirit of a margin doodle on an old
 * recipe card. Pure inline SVG (no external images) — stroke only, sepia ink.
 */

function Octopus({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M32 10c9 0 15 6 15 14 0 5-2 8-2 12 3 1 5 4 4 7-1 2-4 2-5-1 0 3-2 5-4 4-2-1-1-4 0-6-2 2-5 3-6 1-1-2 1-4 3-5-3 1-6 0-6-2s3-3 6-3c-3-1-5-3-4-5 1-2 4-1 6 1-1-3 0-6 3-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 24c0-8 6-14 15-14M17 24c0 4 1 7 3 10M17 24c-2 3-3 6-2 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="27" cy="20" r="1.4" fill="currentColor" />
      <circle cx="36" cy="20" r="1.4" fill="currentColor" />
    </svg>
  );
}

function Stove({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M14 50V30c0-9 8-16 18-16s18 7 18 16v20"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M10 50h44" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M22 38c2-4 2-7-1-10 4 0 7 2 7 6 3-3 3-6 1-10 5 1 7 5 6 10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M20 50v-6M32 50v-6M44 50v-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Boat({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M12 38l4 10h32l4-10z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M32 38V14M32 16l12 8h-12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 50c4 3 8 3 12 0 4 3 8 3 12 0 4 3 8 3 12 0 4 3 8 3 12 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Sprig({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path d="M32 54V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M32 20c-6-2-10-8-8-14 6 2 9 8 8 14zM32 28c6-2 10-8 8-14-6 2-9 8-8 14zM32 36c-6-2-10-8-8-14 6 2 9 8 8 14zM32 44c6-2 10-8 8-14-6 2-9 8-8 14z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Fish({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M10 32c8-10 20-14 30-10 6 2 10 6 14 10-4 4-8 8-14 10-10 4-22 0-30-10z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M54 32l6-6-2 6 2 6z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="20" cy="30" r="1.4" fill="currentColor" />
      <path d="M14 32c4 2 8 2 12 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Phone({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M22 14c-4 0-8 4-8 8 0 14 14 28 28 28 4 0 8-4 8-8 0-2-1-3-3-4l-7-3c-2-1-4 0-5 2l-2 3c-5-3-9-7-12-12l3-2c2-1 3-3 2-5l-3-7c-1-2-2-3-4-3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MAP = { octopus: Octopus, stove: Stove, boat: Boat, sprig: Sprig, fish: Fish, phone: Phone };

export function Doodle({
  name,
  className,
}: {
  name: keyof typeof MAP;
  className?: string;
}) {
  const Cmp = MAP[name];
  return <Cmp className={className} />;
}
