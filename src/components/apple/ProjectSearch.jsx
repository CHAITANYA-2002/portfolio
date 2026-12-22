import { useEffect, useRef } from 'react';

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const isTypingTarget = (node) =>
  node instanceof HTMLElement && (node.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(node.tagName));

// Search box for the project explorer. Press "/" anywhere on the page to jump into it.
const ProjectSearch = ({ value, onChange }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative w-full max-w-[420px]">
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--a-muted)]">
        <SearchIcon />
      </span>
      <input
        ref={inputRef}
        id="project-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value) {
            event.stopPropagation();
            onChange('');
          }
        }}
        placeholder="Try voice, Power BI, RAG…"
        aria-describedby="project-search-count"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        className="h-12 w-full rounded-full border border-white/10 bg-white/[0.05] pl-11 pr-12 text-[16px] text-white outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[#6e6e73] focus:border-[#2997ff]/60 focus:bg-white/[0.08] focus:shadow-[0_0_0_4px_rgba(41,151,255,0.14)] [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
          aria-label="Clear search"
          className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[18px] text-[var(--a-muted)] transition hover:text-white active:scale-90"
        >
          ×
        </button>
      ) : (
        <kbd
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[11px] text-[var(--a-muted)] md:block"
        >
          /
        </kbd>
      )}
    </div>
  );
};

export default ProjectSearch;
