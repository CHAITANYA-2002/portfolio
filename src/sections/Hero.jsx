import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EASE } from '../lib/motion';
import { useIdle, useMediaQuery, useReducedMotion } from '../lib/hooks';
import { Magnetic } from '../components/ui';

const HeroScene = lazy(() => import('../components/HeroScene'));

const CREDS = ['Microsoft', 'Cyntexa', 'Aru Technologies', 'Celebal', 'IEEE', 'Patent — India'];

/** Words rise from a clipping mask, one line at a time. */
function MaskLine({ children, delay = 0, reduced }) {
  if (reduced) return <span className="block">{children}</span>;
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const idle = useIdle();
  const isCoarse = useMediaQuery('(pointer: coarse)');
  const isNarrow = useMediaQuery('(max-width: 767px)');

  // 3D is decoration: skip it entirely for reduced-motion, and drop the node
  // count on touch devices where it costs the most and shows the least.
  const showScene = idle && !reduced;

  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10">
        {showScene && (
          <Suspense fallback={null}>
            <HeroScene quality={isCoarse || isNarrow ? 'low' : 'high'} />
          </Suspense>
        )}
        {/* Vignette so the type always wins against the lattice behind it. */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_45%,transparent,rgba(8,8,11,0.55)_55%,var(--color-ink-0)_86%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,var(--color-ink-0)_12%,rgba(8,8,11,0.86)_44%,transparent_78%)]" />
      </div>

      <div className="shell relative w-full">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mono-label flex items-center gap-3"
        >
          <span className="relative flex h-1.5 w-1.5">
            {!reduced && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-brass)] opacity-60" />
            )}
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-brass)]" />
          </span>
          Available for product &amp; AI engagements
        </motion.p>

        <h1 className="display mt-7 max-w-[20ch] text-[var(--color-text-1)]">
          {/* Trailing space matters: the two lines are separate blocks, so
              without it the accessible name reads "productsthat". */}
          <MaskLine delay={0.16} reduced={reduced}>
            {'I ship AI products '}
          </MaskLine>
          <MaskLine delay={0.28} reduced={reduced}>
            <span className="italic text-[var(--color-brass)]">that move</span> a number.
          </MaskLine>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: EASE }}
          className="lede mt-8"
        >
          Chaitanya Khurana — Technical Product Manager and builder. I take fintech
          decisioning, RAG systems, healthcare BI and edge AI from a blank repo to
          something a business can point at and measure.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <Link to="/work" className="btn btn-primary">
              See the work
              <span aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <Magnetic strength={0.2}>
            <Link to="/contact" className="btn btn-ghost">
              Start a conversation
            </Link>
          </Magnetic>
        </motion.div>

        {/* Credibility strip — proof before the visitor has to scroll. */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.82 }}
          className="mt-16 border-t border-[var(--color-line-1)] pt-6"
        >
          <p className="mono-label mb-4">Shipped with / published at</p>
          <ul className="m-0 flex flex-wrap gap-x-7 gap-y-2 p-0 list-none">
            {CREDS.map((name) => (
              <li key={name} className="text-sm text-[var(--color-text-3)]">
                {name}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {!reduced && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="pointer-events-none absolute inset-x-0 bottom-7 hidden justify-center md:flex"
          aria-hidden="true"
        >
          <span className="mono-label flex flex-col items-center gap-2">
            Scroll
            <span className="relative block h-8 w-px overflow-hidden bg-[var(--color-line-2)]">
              <motion.span
                className="absolute inset-x-0 top-0 block h-3 bg-[var(--color-brass)]"
                animate={{ y: [-12, 32] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </span>
        </motion.div>
      )}
    </section>
  );
}
