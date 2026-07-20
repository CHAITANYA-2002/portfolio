import { useCallback, useEffect, useRef } from 'react';
import { useSpotlight } from './hooks';

/**
 * Scroll reveal, done natively.
 *
 * The site reveals ~100 elements. A motion component per element made
 * framer-motion the largest main-thread cost on the page. A CSS transition
 * plus ONE shared IntersectionObserver for the whole document does the same
 * thing for effectively nothing — and it degrades to "visible" rather than
 * "invisible" if anything goes wrong, which is the safer failure mode.
 */

let observer = null;
const pending = new Set();

function show(node) {
  node.classList.add('is-in');
  pending.delete(node);
  observer?.unobserve(node);
}

/**
 * An instant jump (scroll restoration, programmatic scrollTo) can carry an
 * element from below the fold to above the viewport without ever crossing the
 * observer threshold — no callback fires and the element stays invisible
 * forever. One rAF-throttled sweep for the whole document catches that.
 */
function sweep() {
  pending.forEach((node) => {
    if (node.getBoundingClientRect().bottom < 0) show(node);
  });
  if (pending.size === 0) window.removeEventListener('scroll', onScroll);
}

let queued = false;
function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    sweep();
  });
}

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) show(entry.target);
      });
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  return observer;
}

/**
 * Attach to any element. `delay` is milliseconds of stagger.
 * Returns a ref — the element must carry the `reveal` class.
 */
export function useReveal(delay = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (delay) node.style.setProperty('--reveal-delay', `${delay}ms`);

    // Already on screen at mount (above the fold, or a deep link landed past
    // it) — show it immediately rather than waiting for a threshold crossing
    // that may never come.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      node.classList.add('is-in');
      return undefined;
    }
    if (rect.bottom <= 0) {
      node.classList.add('is-in');
      return undefined;
    }

    const obs = getObserver();
    obs.observe(node);
    pending.add(node);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      obs.unobserve(node);
      pending.delete(node);
    };
  }, [delay]);

  return ref;
}

/**
 * Cards need both the reveal ref and the spotlight ref on the same node.
 * Merging them here keeps every card site down to one ref prop.
 */
export function useRevealSpotlight(delay = 0) {
  const revealRef = useReveal(delay);
  const { ref: spotRef, onPointerMove } = useSpotlight();

  const ref = useCallback(
    (node) => {
      revealRef.current = node;
      spotRef.current = node;
    },
    [revealRef, spotRef],
  );

  return { ref, onPointerMove };
}
