'use client';

import { useGlossaryRichText } from '@repo/toolbox/glossary/use-glossary-rich-text';
import {
  CalendarCheckIcon,
  LayoutDashboardIcon,
  ListTreeIcon,
  PackageIcon,
  PanelsTopLeftIcon,
  PlugIcon,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Reveal } from '@/components/reveal';

/** What a business tool can be, as plain-language panels — no mock dashboards, no fake numbers. */
export function BusinessExamplesSection() {
  const t = useTranslations('Business');
  const richText = useGlossaryRichText({ highlightClassName: 'text-brand dark:text-violet-300' });

  const examples = [
    { Icon: CalendarCheckIcon, title: t('example_booking_title'), text: t('example_booking_text') },
    { Icon: ListTreeIcon, title: t('example_customers_title'), text: t('example_customers_text') },
    { Icon: PackageIcon, title: t('example_inventory_title'), text: t('example_inventory_text') },
    { Icon: PanelsTopLeftIcon, title: t('example_portals_title'), text: t('example_portals_text') },
    { Icon: LayoutDashboardIcon, title: t('example_dashboards_title'), text: t('example_dashboards_text') },
    { Icon: PlugIcon, title: t('example_integrations_title'), text: t.rich('example_integrations_text', richText) },
  ] as const;

  return (
    <section className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 sm:px-10 sm:py-20" id="examples">
      <Reveal>
        <h2 className="font-display max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t('examples_title')}
        </h2>
        <p className="text-ink-soft mt-3 max-w-2xl text-pretty">{t('examples_intro')}</p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {examples.map((example, index) => (
          <Reveal delay={(index % 3) * 0.07} key={example.title}>
            <article className="bg-paper-raised border-ink/10 dark:border-cream/15 h-full rounded-3xl border p-6">
              <span className="bg-brand/10 text-brand grid size-11 place-items-center rounded-2xl dark:bg-violet-300/10 dark:text-violet-300">
                <example.Icon aria-hidden className="size-5" />
              </span>
              <h3 className="font-display mt-4 text-xl font-semibold text-balance">{example.title}</h3>
              <p className="text-ink-soft mt-2 text-pretty">{example.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
