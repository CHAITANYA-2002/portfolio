import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { EASE } from '../lib/motion';
import { useScrollLock } from '../lib/hooks';

const SECTIONS = [
  ['Selected work', '/#work'],
  ['Experience', '/#journey'],
  ['Capabilities', '/#skills'],
  ['Research & IP', '/#research'],
  ['Credentials', '/#credentials'],
  ['Contact', '/contact'],
  ['Experiments', '/experiments'],
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();

  useScrollLock(open);

  const items = useMemo(() => {
    const all = [
      ...SECTIONS.map(([label, to]) => ({ group: 'Navigate', label, to })),
      ...portfolioData.projects.map((p) => ({
        group: 'Case studies',
        label: p.title,
        hint: p.outcome,
        to: `/work/${p.id}`,
      })),
      { group: 'Elsewhere', label: 'GitHub', to: 'https://github.com/CHAITANYA-2002', external: true },
      {
        group: 'Elsewhere',
        label: 'LinkedIn',
        to: 'https://linkedin.com/in/chaitanya-khurana',
        external: true,
      },
      { group: 'Elsewhere', label: `Email — ${portfolioData.email}`, to: `mailto:${portfolioData.email}`, external: true },
    ];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((i) => `${i.label} ${i.hint ?? ''}`.toLowerCase().includes(q));
  }, [query]);

  // The palette is mounted fresh on each open, so query/cursor already start
  // clean — this only needs to move focus in.
  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  // Clamp on read rather than in an effect: typing can shrink the result set
  // below the stored cursor, and correcting that in an effect costs a render.
  const active = Math.min(cursor, Math.max(items.length - 1, 0));

  // Keep the highlighted row inside the scroll container. At index 0, reset
  // the scroll instead — scrollIntoView pins the row to the container edge and
  // pushes its group heading out of sight.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (active === 0) {
      list.scrollTop = 0;
      return;
    }
    list.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const run = (item) => {
    onClose();
    if (!item) return;
    if (item.external) {
      window.open(item.to, item.to.startsWith('mailto:') ? '_self' : '_blank', 'noopener,noreferrer');
    } else {
      navigate(item.to);
    }
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setCursor((c) => (c + 1) % Math.max(items.length, 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setCursor((c) => (c - 1 + items.length) % Math.max(items.length, 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(items[active]);
    } else if (event.key === 'Escape') {
      onClose();
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close command menu"
            onClick={onClose}
            className="absolute inset-0 bg-black/72 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onKeyDown={onKeyDown}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="relative w-full max-w-xl overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-2)] bg-[var(--color-ink-2)] shadow-[var(--lift-2)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--color-line-1)] px-4">
              <span className="mono-label mono-label--brass shrink-0">⌘K</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, case study, or link…"
                aria-label="Search"
                className="w-full bg-transparent py-4 text-[var(--color-text-1)] outline-none placeholder:text-[var(--color-text-3)]"
              />
            </div>

            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {items.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-[var(--color-text-3)]">
                  Nothing matches “{query}”.
                </p>
              )}

              {items.map((item, i) => {
                const showGroup = item.group !== lastGroup;
                lastGroup = item.group;
                return (
                  <div key={`${item.group}-${item.label}`}>
                    {showGroup && <p className="mono-label px-3 pb-2 pt-4">{item.group}</p>}
                    <button
                      type="button"
                      data-index={i}
                      onMouseMove={() => setCursor(i)}
                      onClick={() => run(item)}
                      className={`flex w-full items-baseline justify-between gap-4 rounded-[var(--r-sm)] px-3 py-2.5 text-left text-sm transition-colors ${
                        active === i
                          ? 'bg-[rgba(199,178,122,0.1)] text-[var(--color-text-1)]'
                          : 'text-[var(--color-text-2)]'
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                      {item.hint && (
                        <span className="shrink-0 font-mono text-[11px] text-[var(--color-text-3)]">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-4 border-t border-[var(--color-line-1)] px-4 py-2.5">
              {[
                ['↑↓', 'navigate'],
                ['↵', 'open'],
                ['esc', 'close'],
              ].map(([key, action]) => (
                <span key={key} className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-3)]">
                  <kbd className="rounded border border-[var(--color-line-2)] px-1.5 py-0.5 font-mono">
                    {key}
                  </kbd>
                  {action}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
