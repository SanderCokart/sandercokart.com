'use client';

import { Navigation } from '@/components/navigation';

import { usePathname } from '@/i18n/navigation';
import { links, serviceLinks } from '@/lib/nav-links';

const pathsWithServiceLinks = new Set(['/', '/privacy']);

/**
 * Header links for the current page: the four services on the home page and the privacy statement, which have no FAQ
 * or form of their own, and the page's own sections elsewhere.
 * Navigation swaps them with an exit and entrance on desktop.
 */
export function SiteNavigation() {
  const hasOwnSections = !pathsWithServiceLinks.has(usePathname());

  return <Navigation links={hasOwnSections ? links : serviceLinks} />;
}
