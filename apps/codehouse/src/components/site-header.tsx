import { ArrowRightIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { HouseMark } from '@/components/house-mark';
import { LocaleSwitcher } from '@/components/locale-switcher';

import { Link } from '@/i18n/navigation';
import { serviceLinks } from '@/lib/nav-links';

/**
 * Redesigned site header (v2, card-free): a quiet top bar with the line-drawn
 * house mark and Space Grotesk wordmark, plain text nav links, the language
 * switcher and a text CTA. A single hairline separates it from the page.
 */
export function SiteHeader() {
  const t = useTranslations('common');

  return (
    <header className="border-border bg-cream/90 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 py-3.5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Sander's CodeHouse — home">
          <HouseMark className="size-9 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="font-display text-ink text-lg leading-none font-bold tracking-tight sm:text-xl">
            sander&apos;s <span className="text-brand-violet">codehouse</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-7 lg:flex">
          {serviceLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ink/75 hover:text-brand-violet text-sm font-semibold underline-offset-4 transition-colors hover:underline hover:decoration-sun hover:decoration-2">
              {t(link.t)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4 lg:ml-0">
          <LocaleSwitcher />
          <Link
            href="/consumer#ask-for-a-quote"
            className="text-sun-deep hover:text-brand-violet group hidden items-center gap-1.5 text-sm font-bold transition-colors sm:inline-flex">
            {t('navigation_ask-for-a-quote')}
            <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <nav aria-label="Services" className="flex gap-6 overflow-x-auto px-5 pb-3 whitespace-nowrap lg:hidden">
        {serviceLinks.map(link => (
          <Link key={link.href} href={link.href} className="text-ink/75 hover:text-brand-violet text-sm font-semibold">
            {t(link.t)}
          </Link>
        ))}
      </nav>
    </header>
  );
}
