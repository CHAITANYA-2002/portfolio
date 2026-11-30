import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_OUT } from './ease';

const SEEN_KEY = 'ck-intro-seen';
const HOLD_MS = 1250;

const shouldPlay = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(SEEN_KEY) !== '1';
  } catch {
    return false;
  }
};

const letters = 'Chaitanya Khurana'.split('');

/**
 * A short opening title, once per browser session: the name rises letter by
 * letter, a hairline draws under it, then the curtain lifts. Calls onDone when
 * the page underneath should start its own entrance.
 */
const Intro = ({ onDone }) => {
  const [visible, setVisible] = useState(shouldPlay);

  useEffect(() => {
    if (!visible) {
      onDone();
      return undefined;
    }
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // Private mode can refuse storage; the intro simply plays again next time.
    }
    const timer = window.setTimeout(() => setVisible(false), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [visible, onDone]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: EASE_OUT } }}
          aria-hidden="true"
        >
          <motion.div
            exit={{ y: -40, scale: 0.96, transition: { duration: 0.7, ease: EASE_OUT } }}
            className="text-center"
          >
            <p className="a-intro-name">
              {letters.map((letter, index) => (
                <span key={`${letter}-${index}`} className="a-mask-word">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, delay: 0.05 + index * 0.028, ease: EASE_OUT }}
                  >
                    {letter === ' ' ? ' ' : letter}
                  </motion.span>
                </span>
              ))}
            </p>
            <motion.span
              className="mx-auto mt-5 block h-px w-40 origin-left bg-gradient-to-r from-[#5ac8fa] via-[#bf5af2] to-[#ff6482]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Intro;
