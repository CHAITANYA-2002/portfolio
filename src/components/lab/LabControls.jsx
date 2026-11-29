import { useEffect, useRef } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import { labCategories } from '../../data/labNotes';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <line x1="20" y1="20" x2="16.5" y2="16.5" />
  </svg>
);

// Search (press "/" to focus), category segments with live counts, and sort.
const LabControls = ({ query, onQuery, category, onCategory, sort, onSort, counts }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKey = (event) => {
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if (event.key === '/' && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === 'Escape' && document.activeElement === inputRef.current) onQuery('');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onQuery]);

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <LayoutGroup id="lab-filter">
        <div className="a-segment a-scrollbar-none max-w-full overflow-x-auto" role="group" aria-label="Filter repositories">
          {labCategories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => onCategory(item)}>
              {category === item && (
                <motion.span layoutId="lab-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
              )}
              <span className="relative">
                {item} <span className="opacity-50">{counts[item] ?? 0}</span>
              </span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative w-full sm:flex-1 lg:w-[300px] lg:flex-none">
          <span className="sr-only">Search repositories</span>
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--a-muted)]">
            <SearchIcon />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Search repos, tools, topics"
            className="h-11 w-full rounded-full border border-white/10 bg-white/[0.05] pl-11 pr-10 text-[15px] text-white outline-none transition placeholder:text-[var(--a-muted)] focus:border-[#2997ff]/60 focus:bg-white/[0.08]"
          />
          <kbd className="pointer-events-none absolute right-3.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-white/15 px-1.5 text-[11px] text-[var(--a-muted)] sm:block">/</kbd>
        </label>
        <label className="relative w-full sm:w-auto">
          <span className="sr-only">Sort repositories</span>
          <select
            value={sort}
            onChange={(event) => onSort(event.target.value)}
            className="h-11 w-full cursor-pointer appearance-none rounded-full border border-white/10 bg-white/[0.05] pl-4 pr-9 text-[14px] text-white outline-none focus:border-[#2997ff]/60"
          >
            <option value="recent" className="bg-[#1c1c1e]">Recently updated</option>
            <option value="name" className="bg-[#1c1c1e]">Name A–Z</option>
          </select>
          <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] text-[var(--a-muted)]">▾</span>
        </label>
      </div>
    </div>
  );
};

export default LabControls;
