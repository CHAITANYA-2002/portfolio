import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { projectFilters, projectMeta } from '../../data/showcase';
import ProjectPanel from './ProjectPanel';
import ProjectSearch from './ProjectSearch';
import Reveal from './Reveal';
import MaskedText from './motion/MaskedText';

const MUTED = 'text-[var(--a-muted)]';

const projects = portfolioData.projects.map((project, index) => ({
  project,
  index,
  meta: projectMeta[project.id] ?? { tags: [], accent: '#2997ff' },
}));

const haystack = ({ project, meta }) =>
  [project.title, project.outcome, project.problem, ...(project.techStack ?? []), ...(project.hardSkills ?? []), ...meta.tags]
    .join(' ')
    .toLowerCase();
const searchIndex = new Map(projects.map((entry) => [entry.project.id, haystack(entry)]));
const matchesQuery = (entry, query) =>
  query.split(/\s+/).filter(Boolean).every((word) => searchIndex.get(entry.project.id).includes(word));

const countFor = (filter) =>
  filter === 'All' ? projects.length : projects.filter(({ meta }) => meta.tags.includes(filter)).length;

const FilterBar = ({ active, onChange }) => (
  <LayoutGroup id="project-filter">
    <div className="a-segment a-scrollbar-none max-w-full overflow-x-auto" role="group" aria-label="Filter projects">
      {projectFilters.map((filter) => (
        <button key={filter} type="button" aria-pressed={active === filter} onClick={() => onChange(filter)}>
          {active === filter && (
            <motion.span
              layoutId="filter-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative">
            {filter} <span className="opacity-50">{countFor(filter)}</span>
          </span>
        </button>
      ))}
    </div>
  </LayoutGroup>
);

const RailItem = ({ entry, active, onSelect }) => (
  <button
    type="button"
    onClick={onSelect}
    aria-current={active ? 'true' : undefined}
    className={`group relative flex w-[230px] shrink-0 items-start gap-3 rounded-2xl border-0 px-3.5 py-3 text-left transition lg:w-full ${
      active ? 'bg-white/[0.07]' : 'bg-transparent hover:bg-white/[0.04]'
    }`}
  >
    {active && (
      <motion.span
        layoutId="rail-marker"
        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
        style={{ background: entry.meta.accent }}
        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
      />
    )}
    <span className="a-mono mt-[3px] w-6 shrink-0" style={active ? { color: entry.meta.accent } : undefined}>
      {String(entry.index + 1).padStart(2, '0')}
    </span>
    <span className="min-w-0">
      <span className={`block truncate text-[15px] font-semibold tracking-[-0.015em] ${active ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>
        {entry.project.title.split(' — ')[0]}
      </span>
      <span className="mt-0.5 block truncate text-[13px] text-[var(--a-muted)]">{entry.project.outcome}</span>
    </span>
    {entry.project.liveUrl && (
      <span className="ml-auto mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#30d158]" title="Live" />
    )}
  </button>
);

// Every project in one place: filter, pick from the rail, read the full build.
const ProjectExplorer = () => {
  const [filter, setFilter] = useState('All');
  const [activeId, setActiveId] = useState(projects[0].project.id);
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();

  const visible = useMemo(
    () =>
      projects.filter(
        (entry) => (filter === 'All' || entry.meta.tags.includes(filter)) && (!normalized || matchesQuery(entry, normalized)),
      ),
    [filter, normalized],
  );
  const active = visible.find(({ project }) => project.id === activeId) ?? visible[0];

  const changeFilter = (next) => {
    setFilter(next);
    const first = next === 'All' ? projects[0] : projects.find(({ meta }) => meta.tags.includes(next));
    if (first) setActiveId(first.project.id);
  };

  return (
    <section id="projects" className="a-section pt-0">
      <div className="mx-auto w-full max-w-[1280px] px-[22px]">
        <Reveal className="mb-12 text-center">
          <p className="a-eyebrow">Every project</p>
          <MaskedText
            className="a-headline mx-auto mt-3 max-w-[18ch]"
            parts={[{ text: `All ${projects.length} builds.` }, { text: 'One place.', className: MUTED }]}
          />
          <p className="mx-auto mt-5 max-w-[46ch] text-[15px] text-[var(--a-muted)]">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#30d158] align-middle" /> Green means you
            can open it live right now.
          </p>
          <div className="mt-9 flex flex-col items-center gap-4">
            <ProjectSearch value={query} onChange={setQuery} />
            <FilterBar active={filter} onChange={changeFilter} />
            <p id="project-search-count" aria-live="polite" className="text-[13px] text-[var(--a-muted)]">
              {normalized ? `${visible.length} of ${projects.length} projects match “${query.trim()}”` : ''}
            </p>
          </div>
        </Reveal>

        {!active ? (
          <div className="a-tile p-10 text-center">
            <p className="text-[17px] text-white">No project matches “{query.trim()}”.</p>
            <button type="button" onClick={() => { setQuery(''); setFilter('All'); }} className="a-link mt-3 cursor-pointer border-0 bg-transparent">
              Clear search and filters ›
            </button>
          </div>
        ) : (
        <Reveal className="a-tile grid overflow-visible lg:grid-cols-[320px_1fr]">
          <LayoutGroup id="project-rail">
            <nav
              aria-label="Projects"
              className="a-scrollbar-none flex gap-1 overflow-x-auto border-b border-white/[0.08] p-3 lg:sticky lg:top-14 lg:max-h-[calc(100vh-64px)] lg:flex-col lg:self-start lg:overflow-y-auto lg:border-b-0 lg:border-r"
            >
              {visible.map((entry) => (
                <RailItem
                  key={entry.project.id}
                  entry={entry}
                  active={entry.project.id === active.project.id}
                  onSelect={() => setActiveId(entry.project.id)}
                />
              ))}
            </nav>
          </LayoutGroup>
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <ProjectPanel key={active.project.id} project={active.project} meta={active.meta} index={active.index} />
            </AnimatePresence>
          </div>
        </Reveal>
        )}
      </div>
    </section>
  );
};

export default ProjectExplorer;
