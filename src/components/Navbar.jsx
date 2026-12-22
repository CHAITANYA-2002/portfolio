import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import MobileMenu from './nav/MobileMenu';
import { releasePageLock } from './nav/pageLock';
import useActiveSection from './nav/useActiveSection';

const navLinks = [
  { name: 'Work', href: '/#work' },
  { name: 'All projects', href: '/#projects' },
  { name: 'Range', href: '/#range' },
  { name: 'Journey', href: '/#journey' },
  { name: 'Credentials', href: '/#credentials' },
  { name: 'Experiments', href: '/experiments' },
  { name: 'Hire me', href: '/#studio' },
];

const mobileLinks = [...navLinks, { name: 'Contact', href: '/#contact' }];

const SECTION_IDS = ['work', 'projects', 'range', 'journey', 'credentials', 'studio', 'contact'];

const MenuIcon = ({ open }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <motion.line
      x1="4"
      x2="20"
      initial={false}
      animate={open ? { y1: 4, y2: 20, x1: 5, x2: 19 } : { y1: 9, y2: 9, x1: 4, x2: 20 }}
      transition={{ duration: 0.25 }}
    />
    <motion.line
      x1="4"
      x2="20"
      initial={false}
      animate={open ? { y1: 20, y2: 4, x1: 5, x2: 19 } : { y1: 15, y2: 15, x1: 4, x2: 20 }}
      transition={{ duration: 0.25 }}
    />
  </svg>
);

// The location the nav should mark as current: a home section, or a page.
const useCurrentHref = () => {
  const { pathname } = useLocation();
  const section = useActiveSection(SECTION_IDS, pathname === '/');
  if (pathname === '/') return section ? `/#${section}` : '';
  if (pathname.startsWith('/experiments')) return '/experiments';
  if (pathname.startsWith('/work/')) return '/#projects';
  return '';
};

// Thin, translucent bar in the style of apple.com's global nav.
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const toggleRef = useRef(null);
  const currentHref = useCurrentHref();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menu links close the menu themselves; a resize up to the desktop bar closes it too.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const close = (event) => {
      if (event.matches) setIsMobileOpen(false);
    };
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  const closeMenu = useCallback(({ restoreFocus } = {}) => {
    releasePageLock();
    setIsMobileOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  const solid = isScrolled || isMobileOpen;

  return (
    <>
      <nav
        aria-label="Main"
        className={`a-font fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? 'border-b border-white/[0.08]' : 'border-b border-transparent'
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${
            solid ? 'bg-black/72' : 'bg-black/20'
          }`}
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-[linear-gradient(90deg,#5ac8fa,#2997ff,#bf5af2,#ff6482)]"
        />
        <div className="mx-auto flex h-12 max-w-[1120px] items-center justify-between pl-[22px] pr-[11px] lg:px-[22px]">
          <Link to="/" className="flex h-11 items-center whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-white no-underline">
            Chaitanya Khurana
          </Link>

          <div className="hidden items-center gap-6 lg:flex xl:gap-7">
            {navLinks.map((link) => {
              const current = link.href === currentHref;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={current ? 'location' : undefined}
                  className={`relative whitespace-nowrap py-3 text-[12.5px] no-underline transition-colors hover:text-white ${
                    current ? 'text-white' : 'text-[#e8e8ed]/80'
                  }`}
                >
                  {link.name}
                  {current && (
                    <motion.span
                      layoutId="nav-current"
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1.5 mx-auto h-[2px] w-4 rounded-full bg-white/80"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              to="/#contact"
              className="whitespace-nowrap rounded-full bg-[#0071e3] px-3.5 py-1 text-[12.5px] font-medium text-white no-underline transition hover:bg-[#0077ed] active:scale-95"
            >
              Contact
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#e8e8ed] transition active:bg-white/10 lg:hidden"
            onClick={() => setIsMobileOpen((open) => !open)}
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
          >
            <MenuIcon open={isMobileOpen} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileOpen && <MobileMenu id="mobile-menu" links={mobileLinks} activeHref={currentHref} onClose={closeMenu} />}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
