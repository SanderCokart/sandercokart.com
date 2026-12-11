import { cn } from '@repo/ui/lib/utils';
import type { ReactNode } from 'react';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
  dark?: boolean;
};

/** Shared section heading for the redesigned home page: sunny eyebrow pill, Fraunces title, soft subtitle. */
export function SectionHeading({ eyebrow, title, subtitle, align = 'center', dark = false }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-4', align === 'center' ? 'items-center text-center' : 'items-start text-left')}>
      <span
        className={cn(
          'inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase',
          dark ? 'bg-white/15 text-sun' : 'bg-sun/25 text-sun-deep',
        )}>
        {eyebrow}
      </span>
      <h2
        className={cn(
          'font-display max-w-3xl text-3xl leading-[1.08] font-bold text-balance sm:text-4xl lg:text-5xl',
          dark ? 'text-white' : 'text-ink',
        )}>
        {title}
      </h2>
      {subtitle ? (
        <p className={cn('max-w-2xl text-base leading-relaxed text-balance sm:text-lg', dark ? 'text-white/80' : 'text-muted-foreground')}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

/** Renders `<highlight>` rich-text chunks in the redesign's violet italic display style. */
export function highlight(chunks: ReactNode) {
  return <span className="text-brand-violet italic">{chunks}</span>;
}
