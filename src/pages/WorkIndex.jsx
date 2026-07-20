import { useMemo, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../lib/reveal';
import { FeatureCard } from '../sections/Work';

/** Filters derive from the data, so a new project can't fall out of the list. */
function useFilters() {
  return useMemo(() => {
    const counts = new Map();
    portfolioData.projects.forEach((p) =>
      p.hardSkills.forEach((s) => counts.set(s, (counts.get(s) ?? 0) + 1)),
    );
    return [
      'All',
      ...[...counts.entries()]
        .filter(([, n]) => n > 1)
        .sort((a, b) => b[1] - a[1])
        .map(([s]) => s)
        .slice(0, 6),
    ];
  }, []);
}

export default function WorkIndex() {
  const filters = useFilters();
  const [filter, setFilter] = useState('All');
  const headRef = useReveal();

  const projects = useMemo(
    () =>
      filter === 'All'
        ? portfolioData.projects
        : portfolioData.projects.filter((p) => p.hardSkills.includes(filter)),
    [filter],
  );

  return (
    <div className="shell pt-32 pb-24 md:pt-40">
      <header ref={headRef} className="reveal">
        <p className="mono-label mono-label--brass">Case studies</p>
        <h1 className="display mt-6 max-w-[13ch] text-[var(--color-text-1)]">The full archive.</h1>
        <p className="lede mt-6">
          {portfolioData.projects.length} builds — each one written up as problem, approach,
          the hard part, and what shipped.
        </p>
      </header>

      <div
        role="group"
        aria-label="Filter by discipline"
        className="mt-12 flex flex-wrap gap-2 border-y border-[var(--color-line-1)] py-4"
      >
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
            className={`tag transition-colors ${
              filter === name ? 'tag--lit' : ''
            }`}
          >
            {name}
          </button>
        ))}
        <span className="mono-label ml-auto self-center">
          {projects.length} {projects.length === 1 ? 'result' : 'results'}
        </span>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <FeatureCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}
