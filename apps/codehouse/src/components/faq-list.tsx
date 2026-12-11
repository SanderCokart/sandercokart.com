import { cn } from '@repo/ui/lib/utils';

import { Reveal } from '@/components/reveal';

export type FaqItem = {
  question: React.ReactNode;
  answer: React.ReactNode;
};

/**
 * FAQ treatment for the redesign: a marginalia list, not an accordion of cards.
 * Each question sits in the display serif against a short violet rule; the answer is set in a
 * narrower offset column, like notes in a letter's margin. Everything is visible at once —
 * nothing hides behind a click — which suits questions people scan before writing.
 */
export function FaqList({
  id = 'faq',
  title,
  description,
  items,
  className,
}: {
  id?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  items: readonly FaqItem[];
  className?: string;
}) {
  return (
    <section className={cn('scroll-mt-24', className)} id={id}>
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {description ? (
          <p className="text-ink-soft mt-3 max-w-2xl text-pretty dark:text-inherit/80">{description}</p>
        ) : null}
      </Reveal>

      <dl className="mt-10">
        {items.map((item, index) => (
          <Reveal delay={Math.min(index * 0.06, 0.3)} key={index}>
            <div
              className={cn(
                'grid gap-2 py-7 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-10',
                index > 0 && 'border-ink/10 dark:border-cream/15 border-t',
              )}>
              <dt className="border-brand border-l-4 pl-4">
                <span className="font-display block text-lg leading-snug font-semibold text-balance sm:text-xl">
                  {item.question}
                </span>
              </dt>
              <dd className="[&_a]:text-brand max-w-prose pl-4 text-pretty sm:pl-0 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4">
                {item.answer}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
