'use client';

import { Input } from '@repo/ui/components/shadcn/input';
import { cn } from '@repo/ui/lib/utils';
import { SearchIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useMemo, useState } from 'react';

import { Reveal } from '@/components/reveal';

type CategoryId =
  | 'languages'
  | 'frontend'
  | 'ui'
  | 'state'
  | 'backend'
  | 'databases'
  | 'devops'
  | 'testing'
  | 'tooling'
  | 'collaboration';

/** The toolkit itself: proper nouns, identical in every language. */
const TECH_INDEX: Readonly<Record<CategoryId, readonly string[]>> = {
  languages: ['TypeScript', 'JavaScript', 'PHP', 'Rust', 'Bash', 'HTML', 'CSS', 'SQL'],
  frontend: ['React', 'Vue', 'Next.js', 'Vite'],
  ui: ['Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Motion'],
  state: ['React Hook Form', 'Zod', 'TanStack Query'],
  backend: ['Laravel', 'Node.js', 'REST APIs', 'MCP servers', 'Next.js server actions'],
  databases: ['PostgreSQL', 'MySQL', 'Redis'],
  devops: ['Docker', 'GitHub Actions', 'CI/CD', 'Linux servers'],
  testing: ['Playwright', 'Pest', 'Vitest'],
  tooling: ['Git', 'pnpm', 'Turborepo'],
  collaboration: ['GitHub', 'GitLab', 'Jira', 'Linear', 'Slack', 'Microsoft Teams', 'Notion'],
};

const CATEGORIES = Object.keys(TECH_INDEX) as CategoryId[];

/** Searchable tech index: category chips plus a name search, with an honest result count. */
export function FreelanceTechIndexSection() {
  const t = useTranslations('Freelance');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId | 'all'>('all');

  const allItems = useMemo(() => CATEGORIES.flatMap(cat => TECH_INDEX[cat].map(name => ({ name, category: cat }))), []);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return allItems.filter(item => {
      if (category !== 'all' && item.category !== category) return false;
      return needle === '' || item.name.toLowerCase().includes(needle);
    });
  }, [query, category, allItems]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-14 sm:px-10">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{t('tech_title')}</h2>
        <p className="text-ink-soft mt-3 max-w-2xl text-pretty">{t('tech_description')}</p>
      </Reveal>

      <Reveal delay={0.06}>
        <div className="mt-8 flex flex-col gap-4">
          <div className="relative max-w-md">
            <SearchIcon
              aria-hidden
              className="text-ink-soft pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
            />
            <Input
              aria-label={t('tech_search_label')}
              className="pl-9"
              onChange={event => setQuery(event.target.value)}
              placeholder={t('tech_search_placeholder')}
              type="search"
              value={query}
            />
          </div>

          <div aria-label={t('tech_filter_label')} className="flex flex-wrap gap-2" role="group">
            <CategoryChip
              active={category === 'all'}
              label={t('tech_categories_all')}
              onClick={() => setCategory('all')}
            />
            {CATEGORIES.map(cat => (
              <CategoryChip
                active={category === cat}
                key={cat}
                label={t(`tech_categories_${cat}`)}
                onClick={() => setCategory(cat)}
              />
            ))}
          </div>

          <p className="text-ink-soft text-sm" aria-live="polite">
            {t('tech_result_count', { count: results.length, total: allItems.length })}
          </p>
        </div>
      </Reveal>

      {results.length === 0 ? (
        <p className="text-ink-soft mt-6 text-pretty">{t('tech_empty', { query })}</p>
      ) : (
        <Reveal delay={0.08}>
          <ul className="mt-2 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {results.map(item => (
              <li
                className="border-ink/10 dark:border-cream/15 flex items-baseline justify-between gap-3 border-b py-2.5"
                key={`${item.category}-${item.name}`}>
                <span className="font-medium">{item.name}</span>
                <span className="text-ink-soft shrink-0 text-xs">{t(`tech_categories_${item.category}`)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </section>
  );
}

function CategoryChip({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      aria-pressed={active}
      className={cn(
        'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
        active
          ? 'border-brand bg-brand text-white'
          : 'border-ink/20 hover:border-brand hover:text-brand dark:border-cream/25 dark:hover:text-violet-300',
      )}
      onClick={onClick}
      type="button">
      {label}
    </button>
  );
}
