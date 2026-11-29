import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { labCategories } from '../data/labNotes';
import useRepos from '../components/lab/useRepos';
import timeAgo from '../components/lab/timeAgo';
import LanguageBar from '../components/lab/LanguageBar';
import LabControls from '../components/lab/LabControls';
import RepoCard from '../components/lab/RepoCard';
import Reveal from '../components/apple/Reveal';
import useSpotlight from '../components/apple/useSpotlight';

const GITHUB_PROFILE = 'https://github.com/CHAITANYA-2002';

const matches = (repo, query) =>
  [repo.name, repo.description, repo.language, repo.category, ...repo.topics]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .includes(query.toLowerCase());

const Stat = ({ value, label }) => (
  <div className="text-center">
    <p className="a-grad a-grad-live text-[36px] font-bold leading-none tracking-[-0.04em] md:text-[44px]">{value}</p>
    <p className="mt-2 text-[13px] text-[var(--a-muted)]">{label}</p>
  </div>
);

const Skeleton = () => (
  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: 6 }, (_, index) => (
      <div key={index} className="a-tile h-[300px] animate-pulse p-7">
        <div className="h-3 w-24 rounded bg-white/10" />
        <div className="mt-6 h-5 w-2/3 rounded bg-white/10" />
        <div className="mt-6 space-y-2">
          <div className="h-3 rounded bg-white/[0.06]" />
          <div className="h-3 w-5/6 rounded bg-white/[0.06]" />
        </div>
      </div>
    ))}
  </div>
);

const ErrorState = ({ message }) => (
  <div className="a-tile mx-auto max-w-[560px] p-10 text-center">
    <p className="text-[22px] font-bold tracking-[-0.02em] text-white">GitHub is taking a breather.</p>
    <p className="a-body mt-3 text-[15px]">
      The live list couldn’t load right now ({message}). Everything is still on GitHub.
    </p>
    <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="a-btn mt-7">Open my GitHub</a>
  </div>
);

// The lab: every public repo, live from GitHub, searchable and filterable.
const Experiments = () => {
  useSpotlight();
  const { status, repos, message } = useRepos();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('recent');

  const counts = useMemo(
    () => Object.fromEntries(labCategories.map((item) => [item, item === 'All' ? repos.length : repos.filter((repo) => repo.category === item).length])),
    [repos],
  );

  const visible = useMemo(() => {
    const filtered = repos.filter((repo) => (category === 'All' || repo.category === category) && (!query || matches(repo, query)));
    return sort === 'name' ? [...filtered].sort((a, b) => a.name.localeCompare(b.name)) : filtered;
  }, [repos, category, query, sort]);

  const languages = new Set(repos.map((repo) => repo.language).filter(Boolean)).size;
  const liveDemos = repos.filter((repo) => repo.homepage).length;

  return (
    <div className="apple a-grain min-h-screen overflow-x-clip pb-32">
      <section className="relative pt-36 pb-16 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-20 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(191,90,242,0.16),transparent)] blur-2xl"
        />
        <div className="a-shell relative text-center">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="a-eyebrow">
            The lab · live from GitHub
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="a-display mx-auto mt-5 max-w-[13ch]"
          >
            Built in <span className="a-grad a-grad-live">the open.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="a-lede mx-auto mt-7 max-w-[38ch]"
          >
            Every public repository, pulled straight from GitHub: case studies, ML experiments, data work and the code behind
            the products.
          </motion.p>
        </div>
      </section>

      <div className="a-shell">
        {status === 'ready' && (
          <Reveal className="a-tile mb-14 p-8 md:p-10">
            <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
              <Stat value={repos.filter((repo) => !repo.fork).length} label="Original repositories" />
              <Stat value={languages} label="Languages" />
              <Stat value={liveDemos} label="With a live demo" />
              <Stat value={repos[0] ? timeAgo(repos[0].pushedAt).replace(' ago', '') : '—'} label="Since last push" />
            </div>
            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <LanguageBar repos={repos} />
            </div>
          </Reveal>
        )}

        {status !== 'error' && (
          <div className="mb-8">
            <LabControls
              query={query}
              onQuery={setQuery}
              category={category}
              onCategory={setCategory}
              sort={sort}
              onSort={setSort}
              counts={counts}
            />
          </div>
        )}

        {status === 'loading' && <Skeleton />}
        {status === 'error' && <ErrorState message={message} />}
        {status === 'ready' && (
          <>
            <p className="mb-5 text-[13px] text-[var(--a-muted)]">
              Showing {visible.length} of {repos.length}
              {query && <> for “{query}”</>}
            </p>
            <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((repo) => (
                  <RepoCard key={repo.id} repo={repo} query={query} />
                ))}
              </AnimatePresence>
            </motion.div>
            {visible.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-[20px] font-semibold text-white">Nothing matches that yet.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                  }}
                  className="a-link mt-3 cursor-pointer border-0 bg-transparent"
                >
                  Clear filters
                </button>
              </div>
            )}
          </>
        )}

        <Reveal className="mt-28 text-center">
          <h2 className="a-headline mx-auto max-w-[16ch]">
            Like what you see? <span className="text-[var(--a-muted)]">There’s more shipping.</span>
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="a-btn">Follow on GitHub</a>
            <Link to="/#projects" className="a-btn a-btn-ghost">See the case studies</Link>
            <Link to="/#studio" className="a-link">Hire me ›</Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Experiments;
