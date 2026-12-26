import { cn } from '@repo/ui/lib/utils';
import { getTranslations } from 'next-intl/server';
import { FaEnvelope, FaGithub, FaInstagram, FaLifeRing, FaPhone, FaTwitter, FaYoutube } from 'react-icons/fa';

import type { ReactNode } from 'react';

import { CopyToClipboardTooltip as Copy } from '@/components/copy-to-clipboard-tooltip';

import { Link } from '@/i18n/navigation';
import { SALES_EMAIL, SUPPORT_EMAIL } from '@/lib/contact-emails';

import { CopyrightMessage } from './copyright-message';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground transition-colors" id="footer">
      <div className="container max-w-6xl px-6 py-12 sm:py-16">
        <Contact />
        <div className="border-primary-foreground/20 mt-12 flex flex-col items-center gap-8 border-t pt-8 lg:flex-row lg:justify-between">
          <CompanyDetails />
          <Socials />
        </div>
      </div>
    </footer>
  );
}

async function Contact() {
  const t = await getTranslations('Footer');

  return (
    <section aria-labelledby="footer-address-title" id="footer-address">
      <h2 className="mb-8 text-2xl font-bold uppercase sm:text-3xl" id="footer-address-title">
        {t('Address_title')}
      </h2>
      <address className="grid gap-8 not-italic md:grid-cols-2 lg:grid-cols-3">
        <ContactItem href={`mailto:${SALES_EMAIL}`} icon={<FaEnvelope />} label={t('Address_sales')}>
          {SALES_EMAIL}
        </ContactItem>
        <ContactItem href={`mailto:${SUPPORT_EMAIL}`} icon={<FaLifeRing />} label={t('Address_support')}>
          {SUPPORT_EMAIL}
        </ContactItem>
        <ContactItem href="tel:+31630137594" icon={<FaPhone />} label={t('Address_phone')}>
          +31 6 30 13 75 94
        </ContactItem>
      </address>
    </section>
  );
}

type ContactItemProps = {
  children: string;
  href: string;
  icon: ReactNode;
  label: string;
};

function ContactItem({ children, href, icon, label }: ContactItemProps) {
  return (
    <div className="flex items-start gap-4">
      <span
        aria-hidden
        className="bg-primary-foreground/10 grid size-11 shrink-0 place-items-center rounded-lg text-lg">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-primary-foreground/80 text-sm">{label}</p>
        <Link
          className="hover:text-accent text-base font-semibold underline-offset-4 transition-colors hover:underline lg:text-lg"
          href={href}>
          {children}
        </Link>
      </div>
    </div>
  );
}

async function CompanyDetails() {
  const t = await getTranslations('Footer');

  return (
    <div className="space-y-2 text-center text-sm lg:text-left" id="footer-copyright">
      <p className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:justify-center lg:justify-start">
        <span>
          {t('Address_kvk')}: <Copy>89270738</Copy>
        </span>
        <span>
          {t('Address_btw')}: <Copy>NL004710701B39</Copy>
        </span>
      </p>
      <p className="text-primary-foreground/80" data-visual-mask="copyright-year">
        <CopyrightMessage />
      </p>
      <p>
        <Link className="hover:text-accent underline underline-offset-4 transition-colors" href="/privacy">
          {t('privacy_link')}
        </Link>
      </p>
    </div>
  );
}

function Socials() {
  return (
    <section className="flex gap-6" id="footer-socials">
      <Link
        aria-label="Sander's Github"
        className="hover:text-accent text-3xl transition-colors"
        href="https://github.com/sandercokart">
        <FaGithub />
      </Link>
      <Link
        aria-label="Sander's Instagram"
        className="hover:text-accent text-3xl transition-colors"
        href="https://www.instagram.com/sandercokart/">
        <FaInstagram />
      </Link>
      <Link
        aria-label="Sander's Youtube"
        className="hover:text-accent text-3xl transition-colors"
        href="https://youtube.com/SanderCokart">
        <FaYoutube />
      </Link>
      <Link
        aria-label="Sander's Twitter"
        className="hover:text-accent text-3xl transition-colors"
        href="https://twitter.com/sandercokart">
        <FaTwitter />
      </Link>
    </section>
  );
}

async function Links({ className }: { className?: string }) {
  const t = await getTranslations('common');

  return (
    <nav
      aria-label="footer navigation"
      className={cn('font-digital flex-col gap-2 text-2xl', className)}
      id="footer-navigation"
      role="navigation">
      <Link className="hover:text-accent transition-colors" href="/#portfolio">
        {t('navigation_portfolio')}
      </Link>
      <Link className="hover:text-accent transition-colors" href="/#techstack">
        {t('navigation_tech-stack')}
      </Link>
      <Link className="hover:text-accent transition-colors" href="/#testimonials">
        {t('navigation_testimonials')}
      </Link>
      <Link className="hover:text-accent transition-colors" href="/#contact">
        {t('navigation_contact')}
      </Link>
    </nav>
  );
}
