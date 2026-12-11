type HouseMarkProps = {
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
};

/**
 * CodeHouse mark (v2): a single-weight line-drawn house — peaked roof, open
 * walls and an emerald door. Drawn with strokes only so it stays crisp and
 * unfussy at favicon size and next to the wordmark.
 */
export function HouseMark({ className, 'aria-hidden': ariaHidden }: HouseMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      role={ariaHidden ? undefined : 'img'}
      aria-label={ariaHidden ? undefined : "Sander's CodeHouse"}
      aria-hidden={ariaHidden}
      className={className}>
      {/* Roof */}
      <path
        d="M5 24 24 7l19 17"
        stroke="var(--color-brand-violet)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Walls */}
      <path
        d="M11 20v19h26V20"
        stroke="var(--color-brand-violet)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Door */}
      <path d="M24 39V28" stroke="var(--color-brand-emerald)" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}
