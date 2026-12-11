import { getTranslations } from 'next-intl/server';
import { FaEnvelope, FaGithub, FaInstagram, FaPhone, FaTwitter, FaYoutube } from 'react-icons/fa';

import { HouseMark } from '@/components/house-mark';

import { Link } from '@/i18n/navigation';
import { serviceLinks } from '@/lib/nav-links';

import { CopyrightMessage } from './copyright-message';

/**
 * Redesigned footer: deep plum panel with the house mark, service links,
 * contact details (KvK/VAT) and socials. Contact details stay identical to
 * the previous footer.
 */
export async function Footer() {
  const tCommon = await getTranslations('common');
  const t = await getTranslations('Redesign');

  return (
    <footer className="bg-brand-violet text-primary-foreground mt-auto" id="footer">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <HouseMark className="w-12 shrink-0" />
            <p className="font-display text-2xl font-bold">
              Sander&apos;s <span className="text-sun">CodeHouse</span>
            </p>
          </div>
          <p className="text-primary-foreground/80 mt-4 text-sm leading-relaxed">{t('footer_tagline')}</p>
          <p className="text-primary-foreground/70 mt-4 text-xs font-medium">{t('footer_made_with')}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sun text-sm font-bold tracking-widest uppercase">{t('footer_nav_title')}</h2>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            {serviceLinks.map(link => (
              <li key={link.href}>
                <Link className="text-primary-foreground/85 hover:text-sun transition-colors" href={link.href}>
                  {tCommon(link.t)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                className="text-primary-foreground/85 hover:text-sun transition-colors"
                href="/consumer#ask-for-a-quote">
                {tCommon('navigation_ask-for-a-quote')}
              </Link>
            </li>
          </ul>
        </nav>

        <Address />

        <div>
          <h2 className="text-sun text-sm font-bold tracking-widest uppercase">{t('footer_contact_title')}</h2>
          <Socials />
          <p className="text-primary-foreground/70 mt-5 text-xs leading-relaxed">
            <CopyrightMessage />
          </p>
        </div>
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
  ];

  return (
    <section className="mt-4 flex gap-3" id="footer-socials" aria-label="Social media">
      {socials.map(({ label, href, Icon }) => (
        <Link
          key={label}
          aria-label={label}
          className="hover:bg-sun hover:text-ink grid size-11 place-items-center rounded-full bg-white/10 text-xl transition-colors"
          href={href}>
          <Icon aria-hidden />
        </Link>
      ))}
    </section>
  );
}

async function Address() {
  const tFooter = await getTranslations('Footer');
  const t = await getTranslations('Redesign');

  return (
    <section id="footer-address">
      <h2 className="text-sun text-sm font-bold tracking-widest uppercase">{t('footer_contact_title')}</h2>
      <address className="mt-4 space-y-3 text-sm font-medium not-italic">
        <p className="flex items-center gap-3">
          <FaEnvelope aria-hidden className="shrink-0" />
          <Link
            className="hover:text-sun break-all transition-colors"
            href="mailto:sandercokart.business@gmail.com">
            sandercokart.business@gmail.com
          </Link>
        </p>
        <p className="flex items-center gap-3">
          <FaPhone aria-hidden className="shrink-0" />
          <Link className="hover:text-sun transition-colors" href="tel:+31630137594">
            +31 6 3013 7594
          </Link>
        </p>
        <p className="text-primary-foreground/75 text-xs leading-relaxed">
          {tFooter('Address_kvk')}: 89270738 · {tFooter('Address_btw')}: NL004710701B39
        </p>
      </address>
    </section>
  );
}
