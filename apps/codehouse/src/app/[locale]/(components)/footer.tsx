import { getTranslations } from 'next-intl/server';
import { FaEnvelope, FaGithub, FaInstagram, FaPhone, FaTwitter, FaYoutube } from 'react-icons/fa';

import { BrandLockup } from '@/components/brand-mark';
import { CopyToClipboardTooltip as Copy } from '@/components/copy-to-clipboard-tooltip';

import { Link } from '@/i18n/navigation';
import { serviceLinks } from '@/lib/nav-links';

import { CopyrightMessage } from './copyright-message';

/**
 * Footer on a fixed deep-ink ground in both colour schemes: the factual business details
 * (e-mail, phone, KvK, VAT) stay exactly as published on main, now set beside the new lockup.
 */
export async function Footer() {
  const t = await getTranslations('Footer');
  const tCommon = await getTranslations('common');

  return (
    <footer className="bg-night text-cream" id="footer">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 sm:px-10 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <BrandLockup markClassName="text-violet-300" />
          <p className="text-cream/75 mt-4 max-w-sm text-pretty">{t('tagline')}</p>
          <Socials />
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold tracking-wide text-amber-300 uppercase">
            {tCommon('navigation_portfolio')}
          </p>
          <ul className="mt-4 space-y-2.5">
            {serviceLinks.map(link => (
              <li key={link.href}>
                <Link
                  className="text-cream/85 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  href={link.href}
                  prefetch>
                  {tCommon(link.t)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                className="text-cream/85 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                href="/#ask-for-a-quote"
                prefetch>
                {tCommon('navigation_ask-for-a-quote')}
              </Link>
            </li>
          </ul>
        </nav>

        <section id="footer-address" aria-label="Contact details">
          <p className="text-sm font-semibold tracking-wide text-amber-300 uppercase">
            {tCommon('navigation_contact')}
          </p>
          <address className="mt-4 space-y-3 not-italic">
            <div className="flex items-center gap-3">
              <FaEnvelope aria-hidden className="shrink-0 text-violet-300" />
              <a
                className="break-all hover:underline hover:underline-offset-4"
                href="mailto:sandercokart.business@gmail.com">
                sandercokart.business@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <FaPhone aria-hidden className="shrink-0 text-violet-300" />
              <a className="hover:underline hover:underline-offset-4" href="tel:+31630137594">
                +31 6 3013 7594
              </a>
            </div>
            <p className="text-cream/75">
              {t('Address_kvk')}: <Copy>89270738</Copy>
            </p>
            <p className="text-cream/75">
              {t('Address_btw')}: <Copy>NL004710701B39</Copy>
            </p>
          </address>
        </section>
      </div>

      <div className="border-cream/15 border-t">
        <p className="text-cream/60 mx-auto max-w-6xl px-6 py-5 text-xs sm:px-10" data-visual-mask="copyright-year">
          <CopyrightMessage />
        </p>
      </div>
    </footer>
  );
}

function Socials() {
  const socials = [
    { label: "Sander's GitHub", href: 'https://github.com/sandercokart', Icon: FaGithub },
    { label: "Sander's Instagram", href: 'https://www.instagram.com/sandercokart/', Icon: FaInstagram },
    { label: "Sander's YouTube", href: 'https://youtube.com/SanderCokart', Icon: FaYoutube },
    { label: "Sander's Twitter", href: 'https://twitter.com/sandercokart', Icon: FaTwitter },
  ] as const;

  return (
    <section className="mt-6 flex gap-5" id="footer-socials" aria-label="Social media">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          aria-label={label}
          className="text-cream/80 transition-colors hover:text-amber-300"
          href={href}
          rel="noopener noreferrer"
          target="_blank">
          <Icon className="text-2xl" aria-hidden />
        </a>
      ))}
    </section>
  );
}
