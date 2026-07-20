import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useIdle, useMediaQuery, useReducedMotion } from '../lib/hooks';
import { Magnetic } from '../components/ui';

const HeroScene = lazy(() => import('../components/HeroScene'));

const CREDS = ['Microsoft', 'Cyntexa', 'Aru Technologies', 'Celebal', 'IEEE', 'Patent — India'];

/** A headline line sweeping up out of a clipping mask. Pure CSS. */
function MaskLine({ children, delay }) {
  return (
    <span className="anim-mask block overflow-hidden pb-[0.1em]">
      <span className="block" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const idle = useIdle();
  const isCoarse = useMediaQuery('(pointer: coarse)');
  const isNarrow = useMediaQuery('(max-width: 767px)');

  // The lattice is decoration: skip it entirely under reduced motion, and cut
  // the node count on touch devices where it costs most and shows least.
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
        <p className="anim-fade mono-label flex items-center gap-3" style={{ animationDelay: '100ms' }}>
          <span className="relative flex h-1.5 w-1.5">
            {!reduced && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-brass)] opacity-60" />
            )}
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-brass)]" />
          </span>
          Available for product &amp; AI engagements
        </p>

        <h1 className="display mt-7 max-w-[20ch] text-[var(--color-text-1)]">
          {/* Trailing space matters: the two lines are separate blocks, so
              without it the accessible name reads "productsthat". */}
          <MaskLine delay={160}>{'I ship AI products '}</MaskLine>
          <MaskLine delay={280}>
            <span className="italic text-[var(--color-brass)]">that move</span> a number.
          </MaskLine>
        </h1>

        <p className="anim-rise lede mt-8" style={{ animationDelay: '520ms' }}>
          Chaitanya Khurana — Technical Product Manager and builder. I take fintech
          decisioning, RAG systems, healthcare BI and edge AI from a blank repo to
          something a business can point at and measure.
        </p>

        <div
          className="anim-rise mt-10 flex flex-wrap items-center gap-3"
          style={{ animationDelay: '620ms' }}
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
        </div>

        {/* Credibility strip — proof before the visitor has to scroll. */}
        <div
          className="anim-fade mt-16 border-t border-[var(--color-line-1)] pt-6"
          style={{ animationDelay: '820ms' }}
        >
          <p className="mono-label mb-4">Shipped with / published at</p>
          <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-2 p-0">
            {CREDS.map((name) => (
              <li key={name} className="text-sm text-[var(--color-text-3)]">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!reduced && (
        <div
          className="anim-fade pointer-events-none absolute inset-x-0 bottom-7 hidden justify-center md:flex"
          style={{ animationDelay: '1300ms' }}
          aria-hidden="true"
        >
          <span className="mono-label flex flex-col items-center gap-2">
            Scroll
            <span className="relative block h-8 w-px overflow-hidden bg-[var(--color-line-2)]">
              <span className="anim-scroll-hint absolute inset-x-0 top-0 block h-3 bg-[var(--color-brass)]" />
            </span>
          </span>
        </div>
      )}
    </section>
  );
}
