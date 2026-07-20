import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useScrollLock, useScrollSpy } from '../lib/hooks';

const CommandPalette = lazy(() => import('./CommandPalette'));

const SECTION_IDS = ['hero', 'work', 'journey', 'skills', 'research', 'credentials'];

const LINKS = [
  { label: 'Work', to: '/#work', section: 'work' },
  { label: 'Experience', to: '/#journey', section: 'journey' },
  { label: 'Skills', to: '/#skills', section: 'skills' },
  { label: 'Research', to: '/#research', section: 'research' },
];

const SHEET_LINKS = [
  ...LINKS,
  { label: 'Experiments', to: '/experiments' },
  { label: 'Contact', to: '/contact' },
];

export default function Nav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const isHome = pathname === '/';
  const activeSection = useScrollSpy(SECTION_IDS);

  const listRef = useRef(null);
  const indicatorRef = useRef(null);
  const progressRef = useRef(null);

  useScrollLock(menuOpen);

  const isActive = (link) =>
    isHome ? activeSection === link.section : pathname.startsWith(link.to.replace('/#', '/'));

  const activeIndex = LINKS.findIndex(isActive);

  /* Slide the indicator to the active link. Measuring in a layout effect keeps
     it in step with the DOM; a CSS transition does the animating. */
  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const list = listRef.current;
    if (!indicator || !list) return;

    if (activeIndex < 0) {
      indicator.style.opacity = '0';
      return;
    }
    const item = list.children[activeIndex];
    if (!item) return;
    indicator.style.opacity = '1';
    indicator.style.transform = `translate3d(${item.offsetLeft}px, 0, 0)`;
    indicator.style.width = `${item.offsetWidth}px`;
  }, [activeIndex]);

  /* Scroll progress + condensed header state, in one rAF-throttled listener
     writing straight to the DOM — no React render per scroll event. */
  useEffect(() => {
    let queued = false;

    const update = () => {
      queued = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      setScrolled(window.scrollY > 12);
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // ⌘K / Ctrl-K anywhere, and "/" when not already typing.
  useEffect(() => {
    const onKey = (event) => {
      const typing =
        /^(INPUT|TEXTAREA)$/.test(event.target.tagName) || event.target.isContentEditable;
      if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
        event.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // In-sheet links close the menu themselves via go(); this covers the one
  // path they can't — the browser back/forward buttons.
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener('popstate', close);
    return () => window.removeEventListener('popstate', close);
  }, []);

  const go = (to) => {
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <>
      {/* Scroll progress — a 1px brass rule, not a chunky bar. */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[110] h-px origin-left scale-x-0 bg-[var(--color-brass)]"
      />

      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-[background,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'border-b border-[var(--color-line-1)] bg-[rgba(8,8,11,0.72)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-6">
          <Link
            to="/"
            className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-text-1)] transition-opacity hover:opacity-70"
          >
            Chaitanya<span className="text-[var(--color-brass)]">.</span>
          </Link>

          <div className="relative hidden md:block">
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-[var(--r-sm)] border border-[var(--color-line-2)] bg-[rgba(255,255,255,0.05)] opacity-0 transition-[transform,width,opacity] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            />
            <ul ref={listRef} className="relative m-0 flex list-none items-center gap-1 p-0">
              {LINKS.map((link) => {
                const active = isActive(link);
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={active ? 'true' : undefined}
                      className={`block rounded-[var(--r-sm)] px-3.5 py-1.5 text-sm font-medium transition-colors ${
                        active
                          ? 'text-[var(--color-text-1)]'
                          : 'text-[var(--color-text-2)] hover:text-[var(--color-text-1)]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command menu"
              className="hidden items-center gap-2 rounded-[var(--r-sm)] border border-[var(--color-line-2)] px-2.5 py-1.5 text-[var(--color-text-3)] transition-colors hover:border-[var(--color-line-3)] hover:text-[var(--color-text-1)] sm:flex"
            >
              <span className="text-xs">Search</span>
              <kbd className="font-mono text-[10px] leading-none">⌘K</kbd>
            </button>

            <Link to="/contact" className="btn btn-primary hidden px-4 py-2 text-sm sm:inline-flex">
              Let&rsquo;s talk
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center rounded-[var(--r-sm)] border border-[var(--color-line-2)] text-[var(--color-text-1)] md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 block h-px w-4 bg-current transition-transform duration-200 ${
                    menuOpen ? 'translate-y-[5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 block h-px w-4 bg-current transition-transform duration-200 ${
                    menuOpen ? '-translate-y-[5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      {menuOpen && (
        <div className="anim-fade fixed inset-0 z-[99] bg-[var(--color-ink-0)] px-[var(--gutter)] pt-24 md:hidden">
          <ul className="m-0 list-none space-y-1 p-0">
            {SHEET_LINKS.map((link, i) => (
              <li
                key={link.to}
                className="anim-sheet-item"
                style={{ animationDelay: `${40 + i * 45}ms` }}
              >
                <button
                  type="button"
                  onClick={() => go(link.to)}
                  className="flex w-full items-center justify-between border-b border-[var(--color-line-1)] py-4 text-left"
                >
                  <span className="font-display text-2xl text-[var(--color-text-1)]">
                    {link.label}
                  </span>
                  <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="anim-fade mt-10" style={{ animationDelay: '320ms' }}>
            <button type="button" onClick={() => go('/contact')} className="btn btn-primary w-full">
              Start a conversation
            </button>
          </div>
        </div>
      )}

      <Suspense fallback={null}>
        {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
      </Suspense>
    </>
  );
}
