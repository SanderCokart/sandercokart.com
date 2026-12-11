import { Header as BrandHeader } from '@repo/ui/components/header';

import { BrandLockup } from '@/components/brand-mark';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { SiteNavigation } from '@/components/site-navigation';

import { Link } from '@/i18n/navigation';

/**
 * The one header for every Codehouse page. Lives in the `[locale]` layout so it stays mounted
 * across navigations. The lockup is static on purpose: the mark and name are simply there,
 * immediately readable, with no typing or power-on theatrics.
 */
export function SiteHeader() {
  return (
    <BrandHeader
      localeSwitcher={<LocaleSwitcher />}
      navigation={<SiteNavigation />}
      namedLogo={
        <Link aria-label="Sander's CodeHouse — home" className="shrink-0" href="/" prefetch>
          <BrandLockup />
        </Link>
      }
    />
  );
}
