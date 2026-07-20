/**
 * Motion vocabulary. Every animated surface pulls from here so timing stays
 * consistent — and so reduced-motion is honoured in exactly one place.
 */

export const EASE = [0.16, 1, 0.3, 1];

export const spring = { type: 'spring', stiffness: 380, damping: 34, mass: 0.8 };
export const springSoft = { type: 'spring', stiffness: 180, damping: 26 };

/** Standard scroll-reveal. `custom` is the stagger delay in seconds. */
export const rise = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: EASE },
  }),
};

export const fade = {
  hidden: { opacity: 0 },
  show: (delay = 0) => ({ opacity: 1, transition: { duration: 0.5, delay, ease: EASE } }),
};

/** Parent that staggers `rise` children without per-child delay math. */
export const stagger = (gap = 0.07, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Reveal once, slightly before the element is fully in frame. */
export const viewportOnce = { once: true, margin: '0px 0px -12% 0px' };
