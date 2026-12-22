import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { lenisRef } from '../smoothScrollState';

const WHATSAPP_URL = 'https://wa.me/917976989699';
const EASE = [0.16, 1, 0.3, 1];

// While the menu is open the page behind it stops scrolling and leaves the tab order.
const usePageLock = () => {
  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const behind = [document.querySelector('main'), document.querySelector('footer')].filter(Boolean);
    root.style.overflow = 'hidden';
    lenisRef.current?.stop();
    behind.forEach((node) => node.setAttribute('inert', ''));
    return () => {
      root.style.overflow = previousOverflow;
      lenisRef.current?.start();
      behind.forEach((node) => node.removeAttribute('inert'));
    };
  }, []);
};

/** Full-screen menu for phones and tablets, opened from the navbar's menu button. */
const MobileMenu = ({ id, links, activeHref, onClose }) => {
  const reduceMotion = useReducedMotion();
  const firstLinkRef = useRef(null);
  usePageLock();

  useEffect(() => {
    firstLinkRef.current?.focus({ preventScroll: true });
    const onKey = (event) => {
      if (event.key === 'Escape') onClose({ restoreFocus: true });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const item = (index) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0, transition: { delay: 0.04 + index * 0.035, duration: 0.5, ease: EASE } },
          exit: { opacity: 0, transition: { duration: 0.15 } },
        };

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="apple fixed inset-x-0 bottom-0 top-12 z-40 flex flex-col overflow-y-auto overscroll-contain bg-black/[0.94] backdrop-blur-2xl lg:hidden"
    >
      <nav aria-label="Site" className="a-shell flex flex-1 flex-col pb-[max(24px,env(safe-area-inset-bottom))] pt-4">
        <ul className="m-0 list-none p-0">
          {links.map((link, index) => {
            const current = link.href === activeHref;
            return (
              <motion.li key={link.href} {...item(index)} className="border-b border-white/[0.08]">
                <Link
                  ref={index === 0 ? firstLinkRef : undefined}
                  to={link.href}
                  onClick={() => onClose({ restoreFocus: false })}
                  aria-current={current ? 'location' : undefined}
                  className={`flex min-h-[56px] items-center justify-between text-[24px] font-semibold tracking-[-0.025em] no-underline transition-colors active:text-white ${
                    current ? 'text-white' : 'text-[#e8e8ed]/85'
                  }`}
                >
                  {link.name}
                  <span aria-hidden="true" className={`text-[18px] ${current ? 'text-[#2997ff]' : 'text-white/25'}`}>
                    {current ? '●' : '›'}
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>

        <motion.div {...item(links.length)} className="mt-auto pt-10">
          <Link to="/#contact" onClick={() => onClose({ restoreFocus: false })} className="a-btn w-full">
            Start a conversation <span aria-hidden="true">→</span>
          </Link>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <a href={`mailto:${portfolioData.email}`} className="a-btn a-btn-ghost w-full text-[15px]">
              Email
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="a-btn a-btn-ghost w-full text-[15px]">
              WhatsApp
            </a>
          </div>
        </motion.div>
      </nav>
    </motion.div>
  );
};

export default MobileMenu;
