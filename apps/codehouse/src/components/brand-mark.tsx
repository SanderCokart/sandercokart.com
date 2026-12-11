import { cn } from '@repo/ui/lib/utils';

/**
 * The CodeHouse mark, designed from scratch for the clean-slate redesign.
 *
 * Rationale: a pitched roofline with two short eaves over a single amber "doorway light".
 * The little house says *house* (a small, local, human place of work — not a glass tower);
 * the dot between the eaves is the warm light in the doorway. Roof, eaves and one dot survive
 * favicon size, photocopies and single-colour printing, which a segmented mark never would.
 *
 * Wordmark: set in Fraunces (a warm old-style serif), deliberately unlike the Geist sans body
 * text — the serif carries the neighbourly, hand-made register of the business, while the
 * sans underneath stays crisp for reading.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={cn('text-brand dark:text-violet-300', className)}
      fill="none"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.5 15 16 4.5l12.5 10.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.4"
      />
      <path d="M7.5 13.8V24.5M24.5 13.8V24.5" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      <circle cx="16" cy="21" r="2.3" fill="#d97706" />
    </svg>
  );
}

/** Header lockup: mark + serif wordmark. The footer renders a larger variant via {@link BrandLockup}. */
export function BrandLockup({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandMark className={cn('h-8 w-8 shrink-0 sm:h-9 sm:w-9', markClassName)} />
      <span className="font-display text-xl font-semibold tracking-tight whitespace-nowrap sm:text-2xl">
        Sander&rsquo;s CodeHouse
      </span>
    </span>
  );
}
