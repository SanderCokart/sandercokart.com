import { cn } from '@repo/ui/lib/utils';
import { useTranslations } from 'next-intl';

import type { CSSProperties, ReactNode } from 'react';
import type { ServiceId } from '@/lib/nav-links';

import { SegmentLogo } from '@/components/segment-logo';

import { ChapterIndex } from './chapter-index';
import { BlogPreview } from './previews/blog-preview';
import { DashboardPreview } from './previews/dashboard-preview';
import { FreelancePreview } from './previews/freelance-preview';
import { RepositoriesPreview } from './previews/repositories-preview';
import { ServiceChapter } from './service-chapter';
import { serviceOfferings } from './service-offerings';

/** What each service looks like once built, shown between its selling points and its call to action. */
const previews: Record<ServiceId, ReactNode> = {
  'consumer': <BlogPreview />,
  'commercial': <DashboardPreview />,
  'freelance': <FreelancePreview />,
  'open-source': <RepositoriesPreview />,
};

/**
 * The home services as chapters of one continuous surface: backgrounds stay put, content plays in with the intro or
 * as it is reached.
 *
 * - Phones: the intro (logo, slogan, title, chapter index) fills the visible fold, then chapters with sticky
 *   numbered titles.
 * - lg+: split view. The intro and index stay pinned on the left and the index takes the color of the chapter in
 *   view; each chapter fills a screen with its copy and a preview of what that service builds.
 *
 * Animation is CSS only (tw-animate-css classes, chapters.module.css, segment-logo.module.css); the server HTML is the
 * final layout.
 */
export function ServiceOfferingsSection() {
  const t = useTranslations('ServiceOfferingsSection');

  return (
    <section aria-labelledby="services-title" id="services">
      <div className="3xl:max-w-[120rem] 3xl:gap-20 mx-auto grid w-full max-w-7xl lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-12 lg:px-8 2xl:max-w-[96rem] 2xl:gap-16">
        <header
          className={cn(
            '3xl:gap-8 flex flex-col items-center justify-center gap-5 px-6 py-8 text-center 2xl:gap-6',
            // Below lg the intro owns the visible fold: viewport minus the site header and the fixed bottom nav.
            // svh, not dvh: dvh grows when a phone hides its address bar, and the whole page would jump while scrolling.
            'min-h-[calc(100svh-(--spacing(11))-(--spacing(14)))] sm:min-h-[calc(100svh-(--spacing(16))-(--spacing(14)))]',
            'lg:sticky lg:top-16 lg:h-[calc(100svh-(--spacing(16)))] lg:min-h-0 lg:items-start lg:px-0 lg:py-0 lg:text-left',
          )}>
          <SegmentLogo glow label="Sander's CodeHouse" className="3xl:w-80 h-auto w-36 sm:w-40 2xl:w-60" />
          <p
            className="font-digital type-on type-on-caret text-primary dark:text-accent 3xl:text-4xl text-xl 2xl:text-3xl"
            style={{ '--chars': 13, '--type-delay': '0.55s' } as CSSProperties}>
            Let&apos;s code...
          </p>
          <h1
            id="services-title"
            className={cn(
              '3xl:text-[7rem] -mt-2 text-5xl font-bold lg:text-7xl 2xl:text-8xl',
              // Resolves under the typed slogan: out of a blur and up into place.
              'fade-in blur-in-[6px] slide-in-from-bottom-2 animation-duration-600 ease-snap fill-mode-both motion-safe:animate-in delay-950',
            )}>
            {t('title')}
          </h1>
          <ChapterIndex
            labelledBy="services-title"
            entries={serviceOfferings.map(offering => ({
              target: `service-${offering.id}`,
              accent: offering.accent,
              title: t(offering.title),
            }))}
          />
          <p className="text-muted-foreground 3xl:text-2xl hidden text-sm lg:block 2xl:text-lg">
            {t.rich('keyboard_hint', {
              key: chunks => (
                <kbd className="border-foreground/25 bg-card dark:border-border dark:bg-muted/60 3xl:text-lg rounded border px-1.5 font-mono text-xs 2xl:text-sm">
                  {chunks}
                </kbd>
              ),
            })}
          </p>
        </header>
        <ol role="list">
          {serviceOfferings.map((offering, index) => (
            <ServiceChapter
              key={offering.id}
              offering={offering}
              index={index}
              previousAccent={serviceOfferings[index - 1]?.accent}
              preview={previews[offering.id]}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
