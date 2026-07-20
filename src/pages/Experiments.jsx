import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, viewportOnce } from '../lib/motion';
import { useSpotlight } from '../lib/hooks';
import { noteFor } from '../data/repoNotes';
import { TagRow } from '../components/ui';

const ENDPOINT = 'https://api.github.com/users/CHAITANYA-2002/repos?sort=updated&per_page=100';
const CACHE_KEY = 'gh-repos-v1';
const CACHE_TTL = 30 * 60 * 1000; // GitHub allows 60 unauthenticated calls/hour.

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, repos } = JSON.parse(raw);
    return Date.now() - at < CACHE_TTL ? repos : null;
  } catch {
    return null;
  }
}

function RepoCard({ repo, index }) {
  const { ref, onPointerMove } = useSpotlight();
  const note = noteFor(repo.name);
  const topics = repo.topics?.length ? repo.topics : [repo.language].filter(Boolean);
  const updated = new Date(repo.pushed_at ?? repo.updated_at).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <motion.article
      ref={ref}
      onPointerMove={onPointerMove}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25), ease: EASE }}
      className="spotlight group relative flex flex-col rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-6 transition-colors duration-300 hover:border-[var(--color-line-3)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-mono text-sm font-medium text-[var(--color-text-1)]">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer noopener"
            className="after:absolute after:inset-0"
          >
            {repo.name}
          </a>
        </h2>
        {repo.stargazers_count > 0 && (
          <span className="mono-label shrink-0">★ {repo.stargazers_count}</span>
        )}
      </div>

      <p className="mono-label mono-label--brass mt-3">
        {note?.architecture ?? [repo.language, `updated ${updated}`].filter(Boolean).join(' · ')}
      </p>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-text-2)]">
        {note?.rationale ?? repo.description ?? 'No description on the repository yet.'}
      </p>

      {note?.capabilities && (
        <ul className="m-0 mt-5 list-none space-y-1.5 p-0">
          {note.capabilities.map((c) => (
            <li key={c} className="flex gap-2.5 text-[13px] text-[var(--color-text-3)]">
              <span aria-hidden="true" className="mt-[9px] h-px w-2.5 shrink-0 bg-[var(--color-brass)] opacity-60" />
              {c}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex items-end justify-between gap-4">
        <TagRow items={topics.slice(0, 4)} />
        <span
          aria-hidden="true"
          className="shrink-0 text-[var(--color-text-3)] transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[var(--color-brass)]"
        >
          ↗
        </span>
      </div>
    </motion.article>
  );
}

export default function Experiments() {
  const [repos, setRepos] = useState(() => readCache() ?? []);
  const [status, setStatus] = useState(() => (readCache() ? 'ready' : 'loading'));
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (status === 'ready') return undefined;

    const controller = new AbortController();

    fetch(ENDPOINT, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 403 ? 'rate-limited' : `HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const clean = data.filter((r) => !r.fork);
        setRepos(clean);
        setStatus('ready');
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: clean }));
        } catch {
          /* Storage full or blocked — the page works fine uncached. */
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [status]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return repos;
    return repos.filter((repo) => {
      const note = noteFor(repo.name);
      return [repo.name, repo.language, repo.description, note?.architecture, note?.rationale]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [repos, query]);

  return (
    <div className="shell pt-32 pb-24 md:pt-40">
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p className="mono-label mono-label--brass">Lab</p>
        <h1 className="display mt-6 max-w-[14ch] text-[var(--color-text-1)]">
          Everything else I&rsquo;m building.
        </h1>
        <p className="lede mt-6">
          Pulled live from GitHub. Half of these are experiments that never became products —
          which is rather the point of a lab.
        </p>
      </motion.header>

      <div className="mt-12 flex flex-wrap items-center gap-4 border-y border-[var(--color-line-1)] py-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter repositories…"
          aria-label="Filter repositories"
          className="field max-w-sm"
        />
        <span className="mono-label ml-auto" aria-live="polite">
          {status === 'ready' ? `${filtered.length} repositories` : ''}
        </span>
      </div>

      {status === 'loading' && (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="h-56 animate-pulse rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)]"
            />
          ))}
          <p className="sr-only">Loading repositories…</p>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-10 rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-10 text-center">
          <p className="text-[var(--color-text-1)]">Couldn&rsquo;t reach the GitHub API.</p>
          <p className="mx-auto mt-2 max-w-[46ch] text-sm text-[var(--color-text-3)]">
            Usually the unauthenticated rate limit (60 requests an hour). The repositories are
            still there.
          </p>
          <a
            href="https://github.com/CHAITANYA-2002?tab=repositories"
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-ghost mt-6"
          >
            Open on GitHub ↗
          </a>
        </div>
      )}

      {status === 'ready' && filtered.length === 0 && (
        <p className="mt-16 text-center text-[var(--color-text-3)]">
          Nothing matches “{query}”.
        </p>
      )}

      {status === 'ready' && filtered.length > 0 && (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((repo, i) => (
            <RepoCard key={repo.id} repo={repo} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
