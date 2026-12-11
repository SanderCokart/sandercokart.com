import { ArrowRightIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { FaHouseUser, FaLaptopCode, FaOsi, FaStore } from 'react-icons/fa';

import { Reveal } from '@/components/reveal';

import { Link } from '@/i18n/navigation';
import { serviceHrefs } from '@/lib/nav-links';

/**
 * The four offerings as editorial ledger rows — large serif titles, one honest line each,
 * an arrow. Deliberately unnumbered and uneven: a noticeboard index, not a step diagram.
 */
export async function DoorsSection() {
  const t = await getTranslations('Home');

  const doors = [
    {
      href: serviceHrefs.consumer,
      Icon: FaHouseUser,
      title: t('doors_personal_title'),
      line: t('doors_personal_line'),
    },
    { href: serviceHrefs.commercial, Icon: FaStore, title: t('doors_business_title'), line: t('doors_business_line') },
    {
      href: serviceHrefs.freelance,
      Icon: FaLaptopCode,
      title: t('doors_freelance_title'),
      line: t('doors_freelance_line'),
    },
    {
      href: serviceHrefs['open-source'],
      Icon: FaOsi,
      title: t('doors_opensource_title'),
      line: t('doors_opensource_line'),
    },
  ] as const;

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t('doors_title')}</h2>
      </Reveal>

      <ul className="mt-8">
        {doors.map((door, index) => (
          <Reveal key={door.href} delay={index * 0.05}>
            <li>
              <Link
                className="group border-ink/10 hover:bg-paper-raised dark:border-cream/15 dark:hover:bg-paper-raised grid items-center gap-3 border-t py-6 transition-colors last:border-b sm:grid-cols-[auto_minmax(0,5fr)_minmax(0,6fr)_auto] sm:gap-6 sm:px-4"
                href={door.href}
                prefetch>
                <span className="bg-brand/10 text-brand hidden size-11 place-items-center rounded-full sm:grid dark:bg-violet-300/10 dark:text-violet-300">
                  <door.Icon aria-hidden />
                </span>
                <span className="font-display group-hover:text-brand text-2xl font-semibold tracking-tight sm:text-3xl dark:group-hover:text-violet-300">
                  {door.title}
                </span>
                <span className="text-ink-soft max-w-xl text-pretty">{door.line}</span>
                <span className="text-brand hidden items-center gap-2 text-sm font-semibold sm:inline-flex dark:text-violet-300">
                  {t('doors_cta')}
                  <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
