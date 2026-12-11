import { cn } from '@repo/ui/lib/utils';
import type { ReactNode } from 'react';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  dark?: boolean;
};

/**
 * Editorial section heading (v2): a small mono-spaced label over a large
 * Space Grotesk title with Instrument Serif italic accents. Left-aligned,
 * separated from what follows by whitespace and hairlines — no boxes.
 */
export function SectionHeading({ eyebrow, title, subtitle, dark = false }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className={cn('font-mono text-xs font-bold tracking-[0.2em] uppercase', dark ? 'text-sun' : 'text-brand-violet')}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          'font-display max-w-3xl text-4xl leading-[1.04] font-bold tracking-tight text-balance sm:text-5xl',
          dark ? 'text-white' : 'text-ink',
        )}>
        {title}
      </h2>
      {subtitle ? (
        <p className={cn('max-w-2xl text-lg leading-relaxed text-pretty', dark ? 'text-white/75' : 'text-muted-foreground')}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/** Renders `<highlight>` rich-text chunks as Instrument Serif italic in brand violet. */
export function highlight(chunks: ReactNode) {
  return <span className="font-accent text-brand-violet font-normal italic">{chunks}</span>;
}
