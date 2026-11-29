import { useEffect, useState } from 'react';
import { labNotes } from '../../data/labNotes';

const REPOS_URL = 'https://api.github.com/users/CHAITANYA-2002/repos?sort=pushed&per_page=100';

// Merges a raw GitHub repo with its curated note into the shape the page renders.
const toEntry = (repo) => {
  const note = labNotes[repo.name.toLowerCase()] ?? {};
  return {
    id: repo.id,
    name: repo.name,
    url: repo.html_url,
    language: repo.language,
    description: note.blurb ?? repo.description ?? '',
    homepage: note.homepage ?? (repo.homepage && !repo.homepage.includes('github.com') ? repo.homepage : ''),
    category: note.category ?? (repo.fork ? 'Practice' : 'Web & apps'),
    caseStudy: Boolean(note.caseStudy),
    topics: repo.topics ?? [],
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    fork: repo.fork,
    pushedAt: repo.pushed_at,
  };
};

// Loads public repos live from GitHub. Handles rate limits and network errors
// without crashing the page.
const useRepos = () => {
  const [state, setState] = useState({ status: 'loading', repos: [] });

  useEffect(() => {
    const controller = new AbortController();

    fetch(REPOS_URL, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !Array.isArray(data)) {
          throw new Error(data?.message || `GitHub returned ${response.status}`);
        }
        const repos = data.map(toEntry).sort((a, b) => new Date(b.pushedAt) - new Date(a.pushedAt));
        setState({ status: 'ready', repos });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ status: 'error', repos: [], message: error.message });
      });

    return () => controller.abort();
  }, []);

  return state;
};

export default useRepos;
