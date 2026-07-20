import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { EASE, spring } from '../lib/motion';
import { useScrollLock, useScrollSpy } from '../lib/hooks';

const CommandPalette = lazy(() => import('./CommandPalette'));

const SECTION_IDS = ['hero', 'work', 'journey', 'skills', 'research', 'credentials'];

const LINKS = [
  { label: 'Work', to: '/#work', section: 'work' },
  { label: 'Experience', to: '/#journey', section: 'journey' },
  { label: 'Skills', to: '/#skills', section: 'skills' },
  { label: 'Research', to: '/#research', section: 'research' },
];

function Wordmark() {
  return (
    <Link
      to="/"
      className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-text-1)] transition-opacity hover:opacity-70"
    >
      Chaitanya<span className="text-[var(--color-brass)]">.</span>
    </Link>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const isHome = pathname === '/';
  const activeSection = useScrollSpy(SECTION_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ⌘K / Ctrl-K anywhere, and "/" when not already typing.
  useEffect(() => {
    const onKey = (event) => {
      const typing = /^(INPUT|TEXTAREA)$/.test(event.target.tagName) || event.target.isContentEditable;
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

  const isActive = (link) =>
    isHome ? activeSection === link.section : pathname.startsWith(link.to.replace('/#', '/'));

  const go = (to) => {
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <>
      {/* Scroll progress — a 1px brass rule, not a chunky bar. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[110] h-px origin-left bg-[var(--color-brass)]"
      />

      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-[background,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'border-b border-[var(--color-line-1)] bg-[rgba(8,8,11,0.72)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-6">
          <Wordmark />

          {/* Desktop links — shared layoutId slides the indicator between items. */}
          <ul className="m-0 hidden list-none items-center gap-1 p-1 md:flex">
            {LINKS.map((link) => {
              const active = isActive(link);
              return (
                <li key={link.to} className="relative">
                  <Link
                    to={link.to}
                    aria-current={active ? 'true' : undefined}
                    className={`relative block rounded-[var(--r-sm)] px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'text-[var(--color-text-1)]'
                        : 'text-[var(--color-text-2)] hover:text-[var(--color-text-1)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        transition={spring}
                        className="absolute inset-0 -z-10 rounded-[var(--r-sm)] border border-[var(--color-line-2)] bg-[rgba(255,255,255,0.05)]"
                      />
                    )}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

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
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="absolute left-0 top-0 block h-px w-4 bg-current"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="absolute bottom-0 left-0 block h-px w-4 bg-current"
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[99] bg-[var(--color-ink-0)] px-[var(--gutter)] pt-24 md:hidden"
          >
            <ul className="m-0 list-none space-y-1 p-0">
              {[...LINKS, { label: 'Experiments', to: '/experiments' }, { label: 'Contact', to: '/contact' }].map(
                (link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + i * 0.045, duration: 0.4, ease: EASE }}
                  >
                    <button
                      type="button"
                      onClick={() => go(link.to)}
                      className="flex w-full items-center justify-between border-b border-[var(--color-line-1)] py-4 text-left"
                    >
                      <span className="font-display text-2xl text-[var(--color-text-1)]">{link.label}</span>
                      <span className="mono-label">{String(i + 1).padStart(2, '0')}</span>
                    </button>
                  </motion.li>
                ),
              )}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="mt-10"
            >
              <button type="button" onClick={() => go('/contact')} className="btn btn-primary w-full">
                Start a conversation
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Suspense fallback={null}>
        {paletteOpen && <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />}
      </Suspense>
    </>
  );
}
