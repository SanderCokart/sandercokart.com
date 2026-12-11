import { ArrowUpRightIcon, CheckIcon, ScaleIcon, StarIcon } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import type { OpenSourceProjectWithVersions } from '@/lib/github-source-versions';

import { GithubSourceDownload } from '@/components/github-source-download';
import { Reveal } from '@/components/reveal';

import { githubRepoUrl } from '@/lib/open-source-projects';

/**
 * The product shelf: each public project as a shelf card — what it is, who it is for, what it
 * does, its licence note, and a working version picker fed by the GitHub data layer
 * (`getGithubSourceVersions`). Downloads pull source zips straight from GitHub releases.
 */
export async function OpenSourceShelfSection({ projects }: { projects: OpenSourceProjectWithVersions[] }) {
  const t = await getTranslations('OpenSourceProjects');

  return (
    <section className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 sm:px-10 sm:py-20" id="shelf">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t('shelf_title')}</h2>
        <p className="text-ink-soft mt-3 max-w-2xl text-pretty">{t('description')}</p>
      </Reveal>

      <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
        {projects.map((project, index) => {
          const features = t.raw(`projects_${project.id}_features`) as string[];

          return (
            <Reveal className="h-full" delay={(index % 2) * 0.08} key={project.id}>
              <article className="bg-paper-raised border-ink/10 dark:border-cream/15 flex h-full flex-col rounded-3xl border p-7">
                <p className="text-brand font-mono text-xs font-semibold tracking-wide uppercase dark:text-violet-300">
                  {t(`projects_${project.id}_intro`)}
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-display text-3xl font-semibold tracking-tight">
                    {t(`projects_${project.id}_title`)}
                  </h3>
                  {project.stargazersCount !== null ? (
                    <span className="text-ink-soft inline-flex items-center gap-1.5 text-sm">
                      <StarIcon aria-hidden className="size-4 text-amber-500" />
                      {project.stargazersCount} {t('stars_label')}
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 text-pretty">
                  <span className="font-semibold">{t('made_for_label')}:</span>{' '}
                  <span className="text-ink-soft">{t(`projects_${project.id}_audience`)}</span>
                </p>
                <p className="text-ink-soft mt-3 text-pretty">{t(`projects_${project.id}_description`)}</p>

                <h4 className="mt-6 text-sm font-semibold tracking-wide uppercase">{t('features_label')}</h4>
                <ul className="mt-3 flex-1 space-y-2">
                  {features.map(feature => (
                    <li className="flex items-start gap-2.5" key={feature}>
                      <CheckIcon aria-hidden className="text-brand mt-0.5 size-4 shrink-0 dark:text-violet-300" />
                      <span className="text-sm text-pretty">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-ink/10 dark:border-cream/15 mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t pt-5">
                  <GithubSourceDownload versions={project.versions} />
                  <a
                    className="text-brand inline-flex items-center gap-1.5 font-semibold hover:underline hover:underline-offset-4 dark:text-violet-300"
                    href={githubRepoUrl(project)}
                    rel="noopener noreferrer"
                    target="_blank">
                    {t('view_on_github')}
                    <ArrowUpRightIcon aria-hidden className="size-4" />
                  </a>
                </div>

                <p className="text-ink-soft mt-4 flex items-start gap-2 text-xs text-pretty">
                  <ScaleIcon aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                  <span>
                    <span className="font-semibold">{t('licence_label')}:</span> {t('licence_note')}
                  </span>
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
