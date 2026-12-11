import { cn } from '@repo/ui/lib/utils';
import { SparklesIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { HouseMark } from '@/components/house-mark';
import { LocaleSwitcher } from '@/components/locale-switcher';

import { Link } from '@/i18n/navigation';
import { serviceLinks } from '@/lib/nav-links';

/**
 * Redesigned site header: warm sticky bar with the house mark, service links,
 * language switcher and a sunny quote CTA. Lives in the locale layout so it
 * stays mounted across navigations.
 */
export function SiteHeader() {
  const t = useTranslations('common');
  const tr = useTranslations('Redesign');

  return (
    <div className="sticky top-0 z-50">
      <p className="bg-brand-violet text-primary-foreground flex items-center justify-center gap-2 px-4 py-2 text-center text-xs font-semibold tracking-wide sm:text-sm">
        <SparklesIcon aria-hidden className="size-4 shrink-0 text-sun" />
        <span>{tr('banner_portfolio')}</span>
      </p>
      <header className="border-header-border bg-header/85 text-header-foreground shadow-header backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6 lg:px-8">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <HouseMark className="w-10 shrink-0 transition-transform group-hover:-rotate-3 sm:w-12" />
            <span className="min-w-0 leading-tight">
              <span className="font-display block truncate text-lg font-bold sm:text-xl">
                Sander&apos;s <span className="text-brand-violet">CodeHouse</span>
              </span>
              <span className="text-muted-foreground block truncate text-xs font-medium">{tr('header_tagline')}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 md:flex">
            {serviceLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-header-accent hover:bg-header-link-hover focus-visible:text-header-accent rounded-full px-3.5 py-2 text-sm font-semibold transition-colors">
                {t(link.t)}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <LocaleSwitcher />
            <Link
              href="/consumer#ask-for-a-quote"
              className={cn(
                'bg-sun text-ink hover:bg-sun-deep focus-visible:outline-sun-deep hidden rounded-full px-4 py-2 text-sm font-bold shadow-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 sm:inline-flex',
              )}>
              {t('navigation_ask-for-a-quote')}
            </Link>
          </div>
        </div>

        <nav aria-label="Services" className="flex gap-1 overflow-x-auto px-4 pb-3 md:hidden">
          {serviceLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-header-accent hover:bg-header-link-hover shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors">
              {t(link.t)}
            </Link>
          ))}
        </nav>
      </header>
    </div>
  );
}
