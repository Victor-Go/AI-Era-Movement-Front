/** Original abstract composition: an arch (civilisation) opening onto a horizon (the future). No stock imagery. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 400 480" role="img" aria-label="" aria-hidden="true" className="h-full w-full" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--hero-accent)" stopOpacity="0.05" />
          <stop offset="1" stopColor="var(--hero-accent)" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path d="M60 480V200a140 140 0 0 1 280 0v280z" fill="url(#sky)" />
      <path d="M60 480V200a140 140 0 0 1 280 0v280" fill="none" stroke="var(--hero-accent)" strokeWidth="1.5" />
      <path d="M100 480V205a100 100 0 0 1 200 0v275" fill="none" stroke="var(--hero-accent)" strokeOpacity="0.5" strokeWidth="1" />
      <path d="M140 480V210a60 60 0 0 1 120 0v270" fill="none" stroke="var(--hero-accent)" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="200" cy="250" r="26" fill="var(--hero-accent)" opacity="0.85" />
      <path d="M0 390h400M0 420h400M0 450h400" stroke="var(--hero-accent)" strokeOpacity="0.25" />
      <path d="M200 276V480" stroke="var(--hero-accent)" strokeOpacity="0.4" />
    </svg>
  );
}
