import { cn } from '@repo/ui/lib/utils';

/**
 * A slightly-rotated violet price sticker, dashed inner edge like a punched ticket.
 * Used sparingly where a price is the honest headline (home hero, personal packages):
 * it reads as a deliberate label, never as a discount-burst cliché.
 */
export function PriceSticker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'bg-brand text-cream shadow-brand/25 inline-block -rotate-3 rounded-xl px-5 py-3 shadow-lg',
        className,
      )}>
      <span className="border-cream/60 block rounded-lg border border-dashed px-3 py-1.5 text-center">{children}</span>
    </span>
  );
}
