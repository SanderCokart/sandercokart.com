import { cn } from '@repo/ui/lib/utils';

type HouseMarkProps = {
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
};

/**
 * CodeHouse mark: a friendly house roof in brand violet with code chevrons and an
 * emerald door-sign. Replaces the old segmented "SC" logo in the redesign.
 */
export function HouseMark({ className, 'aria-hidden': ariaHidden }: HouseMarkProps) {
  return (
    <svg
      viewBox="0 0 64 56"
      role={ariaHidden ? undefined : 'img'}
      aria-label={ariaHidden ? undefined : "Sander's CodeHouse"}
      aria-hidden={ariaHidden}
      className={cn('h-auto', className)}>
      {/* Roof + walls */}
      <path
        d="M32 3 6 24v4h4v22a4 4 0 0 0 4 4h36a4 4 0 0 0 4-4V28h4v-4L32 3Z"
        fill="var(--color-brand-violet)"
      />
      {/* Sun door-sign */}
      <circle cx="50" cy="14" r="5" fill="var(--color-sun)" stroke="var(--color-cream)" strokeWidth="2" />
      {/* Code chevrons */}
      <path
        d="M24 34l-7 6 7 6M40 34l7 6-7 6M35 32l-6 16"
        fill="none"
        stroke="var(--color-cream)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Emerald step */}
      <rect x="22" y="50" width="20" height="4" rx="2" fill="var(--color-brand-emerald)" />
    </svg>
  );
}
