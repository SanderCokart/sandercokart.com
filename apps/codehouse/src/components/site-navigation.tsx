'use client';

import { cn } from '@repo/ui/lib/utils';
import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/i18n/navigation';
import { serviceLinks } from '@/lib/nav-links';

/**
 * Header navigation: the four offerings by name, plus one always-visible violet "free chat"
 * pill. The pill targets the inline quote form: same-page on the pages that carry it, and on
 * the home page from Open Source (which intentionally has no form of its own). Prefetch is on,
 * so the target is already warm before the click — the chat should feel one tap away.
 */
export function SiteNavigation() {
  const t = useTranslations('common');
  const pathname = usePathname();
  const chatHref = pathname === '/open-source' ? '/#ask-for-a-quote' : '#ask-for-a-quote';

  return (
    <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
      <ul className="hidden items-center gap-1 lg:flex">
        {serviceLinks.map(link => (
          <li key={link.href}>
            <Link
              className={cn(
                'text-header-foreground/80 hover:text-brand rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
                'hover:bg-brand/10 focus-visible:bg-brand/10',
              )}
              href={link.href}
              prefetch>
              {t(link.t)}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        className="bg-brand hover:bg-brand-deep focus-visible:bg-brand-deep rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-colors sm:px-4"
        href={chatHref}
        prefetch>
        {t('navigation_ask-for-a-quote')}
      </Link>
    </nav>
  );
}
