import { BookOpenIcon, HandshakeIcon, ShieldCheckIcon, UserCheckIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import { Reveal } from '@/components/reveal';

/** Plain promises a business can hold the work to — care, ownership, readability, a reachable human. */
export async function BusinessTrustSection() {
  const t = await getTranslations('Business');

  const pillars = [
    { Icon: ShieldCheckIcon, title: t('trust_care_title'), text: t('trust_care_text') },
    { Icon: HandshakeIcon, title: t('trust_ownership_title'), text: t('trust_ownership_text') },
    { Icon: BookOpenIcon, title: t('trust_readable_title'), text: t('trust_readable_text') },
    { Icon: UserCheckIcon, title: t('trust_person_title'), text: t('trust_person_text') },
  ] as const;

  return (
    <section className="border-ink/10 bg-paper-raised/60 dark:border-cream/10 border-y">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-10 sm:py-20">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t('trust_title')}</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <Reveal delay={index * 0.07} key={pillar.title}>
              <pillar.Icon aria-hidden className="text-brand size-6 dark:text-violet-300" />
              <h3 className="font-display mt-3 text-lg font-semibold">{pillar.title}</h3>
              <p className="text-ink-soft mt-2 text-pretty">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
