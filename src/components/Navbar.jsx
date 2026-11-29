import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const navLinks = [
  { name: 'Work', href: '/#work' },
  { name: 'All projects', href: '/#projects' },
  { name: 'Range', href: '/#range' },
  { name: 'Journey', href: '/#journey' },
  { name: 'Credentials', href: '/#credentials' },
  { name: 'Experiments', href: '/experiments' },
  { name: 'Hire me', href: '/#studio' },
];

const MenuIcon = ({ open }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    {open ? (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ) : (
      <>
        <line x1="4" y1="9" x2="20" y2="9" />
        <line x1="4" y1="15" x2="20" y2="15" />
      </>
    )}
  </svg>
);

// Thin, translucent bar in the style of apple.com's global nav.
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solid = isScrolled || isMobileOpen;

  return (
    <nav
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
      <div className="mx-auto flex h-12 max-w-[1120px] items-center justify-between px-[22px]">
        <Link to="/" className="text-[15px] font-semibold tracking-[-0.02em] text-white no-underline">
          Chaitanya Khurana
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-[12.5px] text-[#e8e8ed]/80 no-underline transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="/#contact"
            className="rounded-full bg-[#0071e3] px-3.5 py-1 text-[12.5px] font-medium text-white no-underline transition hover:bg-[#0077ed]"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          className="p-2 text-[#e8e8ed] md:hidden"
          onClick={() => setIsMobileOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
        >
          <MenuIcon open={isMobileOpen} />
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col px-[22px] pb-8 pt-2">
              {[...navLinks, { name: 'Contact', href: '/#contact' }].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="border-b border-white/[0.08] py-3.5 text-[22px] font-semibold tracking-[-0.02em] text-[#e8e8ed] no-underline"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
