import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react';
import { lerpLoop } from '../lib/motion';
import { useReducedMotion } from '../lib/hooks';
import { useReveal } from '../lib/reveal';

/* ── Scroll reveal ─────────────────────────────────────────
   One implementation, used site-wide. Reveals once — replaying on every
   scroll pass reads as a glitch, not polish. CSS-driven; see lib/reveal.js
   for why this isn't a motion component. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useReveal(delay * 1000);
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/** Parent for staggered lists — children should be <RevealGroup.Item>. */
export function RevealGroup({ children, gap = 0.07, delay = 0, className = '', ...rest }) {
  return (
    <div className={className} {...rest}>
      {Children.map(children, (child, i) =>
        isValidElement(child) ? cloneElement(child, { _delay: (delay + i * gap) * 1000 }) : child,
      )}
    </div>
  );
}

RevealGroup.Item = function RevealItem({
  children,
  className = '',
  as: Tag = 'div',
  _delay = 0,
  ...rest
}) {
  const ref = useReveal(_delay);
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

/* ── Magnetic button ───────────────────────────────────────
   Pulls toward the cursor within its bounds. Hand-rolled easing rather than a
   spring library: writes transform straight to the node, so no React render
   per pointer move. Disabled outright under reduced motion. */
export function Magnetic({ children, strength = 0.32, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    if (reduced) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const loop = lerpLoop((f) => {
      const s = state.current;
      s.x += (s.tx - s.x) * f;
      s.y += (s.ty - s.y) * f;
      const settled = Math.abs(s.tx - s.x) < 0.1 && Math.abs(s.ty - s.y) < 0.1;
      if (settled) {
        s.x = s.tx;
        s.y = s.ty;
      }
      node.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
      return !settled;
    }, 0.18);

    const onMove = (event) => {
      const r = node.getBoundingClientRect();
      state.current.tx = (event.clientX - (r.left + r.width / 2)) * strength;
      state.current.ty = (event.clientY - (r.top + r.height / 2)) * strength;
      loop.kick();
    };

    const onLeave = () => {
      state.current.tx = 0;
      state.current.ty = 0;
      loop.kick();
    };

    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);

    return () => {
      loop.stop();
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced, strength]);

  if (reduced) return <span className={className}>{children}</span>;

  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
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
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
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
