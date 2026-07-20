import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { rise, stagger, viewportOnce, spring } from '../lib/motion';
import { useReducedMotion, useSpotlight } from '../lib/hooks';

/* ── Scroll reveal ─────────────────────────────────────────
   One implementation, used site-wide. Reveals once — replaying on
   every scroll pass reads as a glitch, not polish. */
export function Reveal({ children, delay = 0, as = 'div', className = '', ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={rise}
      custom={delay}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Parent for staggered lists — children should be <Reveal.Item>. */
export function RevealGroup({ children, gap = 0.07, delay = 0, className = '', ...rest }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={stagger(gap, delay)}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

RevealGroup.Item = function RevealItem({ children, className = '', as = 'div', ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag variants={rise} className={className} {...rest}>
      {children}
    </Tag>
  );
};

/* ── Magnetic button ───────────────────────────────────────
   Pulls toward the cursor within its bounds. Disabled outright under
   reduced motion and on touch (where there is no hover to magnetise). */
export function Magnetic({ children, strength = 0.32, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.6 });

  if (reduced) return <span className={className}>{children}</span>;

  const onMove = (event) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy, display: 'inline-flex' }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

/* ── Tilt card ─────────────────────────────────────────────
   Subtle 3D tilt + brass spotlight. Both opt out under reduced motion. */
export function TiltCard({ children, className = '', max = 5, ...rest }) {
  const reduced = useReducedMotion();
  const { ref, onPointerMove } = useSpotlight();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, spring);
  const sry = useSpring(ry, spring);
  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);

  const onMove = (event) => {
    onPointerMove(event);
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className={`spotlight ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ── Section heading ───────────────────────────────────────
   Index + rule + title. The numbering is the "instrument" cue —
   sections read as plates in a technical document. */
export function SectionHead({ index, kicker, title, copy, id }) {
  return (
    <header className="mb-14 md:mb-20">
      <Reveal className="flex items-center gap-4">
        <span className="mono-label mono-label--brass">{index}</span>
        <span className="h-px flex-1 bg-[var(--color-line-1)]" aria-hidden="true" />
        <span className="mono-label">{kicker}</span>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 id={id} className="heading mt-8 max-w-[19ch] text-[var(--color-text-1)]">
          {title}
        </h2>
      </Reveal>

      {copy && (
        <Reveal delay={0.14}>
          <p className="lede mt-6">{copy}</p>
        </Reveal>
      )}
    </header>
  );
}

/* ── Tag row ───────────────────────────────────────────────
   `lit` marks the primary stack only. Emphasising everything
   emphasises nothing — that was the old four-colour pill problem. */
export function TagRow({ items, lit = false, label }) {
  if (!items?.length) return null;
  return (
    <div>
      {label && <p className="mono-label mb-3">{label}</p>}
      <ul className="flex flex-wrap gap-2 p-0 m-0 list-none">
        {items.map((item) => (
          <li key={item} className={`tag ${lit ? 'tag--lit' : ''}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Copy-to-clipboard ─────────────────────────────────────── */
export function CopyButton({ value, label = 'Copy' }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked (insecure context / denied) — the address is
         still visible and selectable, so fail quietly. */
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost text-sm">
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  );
}
