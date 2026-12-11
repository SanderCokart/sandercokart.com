import { getTranslations } from 'next-intl/server';

import { Reveal } from '@/components/reveal';

/** Skills as a CV index: term on the left, what it means in practice on the right. */
export async function FreelanceSkillsSection() {
  const t = await getTranslations('Freelance');

  const skills = [
    { title: t('skills_api_title'), description: t('skills_api_description') },
    { title: t('skills_database_title'), description: t('skills_database_description') },
    { title: t('skills_frontend_title'), description: t('skills_frontend_description') },
    { title: t('skills_services_title'), description: t('skills_services_description') },
    { title: t('skills_devops_title'), description: t('skills_devops_description') },
    { title: t('skills_agile_title'), description: t('skills_agile_description') },
  ] as const;

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {t('skills_title')}
        </h2>
        <p className="text-ink-soft mt-3 max-w-2xl text-pretty">{t('skills_description')}</p>
      </Reveal>

      <dl className="mt-10">
        {skills.map((skill, index) => (
          <Reveal delay={Math.min(index * 0.04, 0.2)} key={skill.title}>
            <div className="border-ink/10 dark:border-cream/15 grid gap-1.5 border-t py-5 last:border-b sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-8">
              <dt className="font-display text-lg font-semibold">{skill.title}</dt>
              <dd className="text-ink-soft max-w-prose text-pretty">{skill.description}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
