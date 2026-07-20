import { useCallback, useEffect, useRef, useState } from 'react';

/** True when the OS asks for reduced motion. Drives every opt-out below. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/** True while the viewport is at or below `width`. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia(query).matches,
  );

  useEffect(() => {
    const mq = matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/**
 * Cursor-follow spotlight. Writes --mx/--my straight to the node so the
 * gradient repaints without a React render per mousemove.
 */
export function useSpotlight() {
  const ref = useRef(null);

  const onPointerMove = useCallback((event) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, []);

  return { ref, onPointerMove };
}

/**
 * Which section is currently in view. Uses IntersectionObserver rather than a
 * scroll handler so it costs nothing while idle.
 */
export function useScrollSpy(ids, { rootMargin = '-45% 0px -50% 0px' } = {}) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin, threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids, rootMargin]);

  return active;
}

/**
 * Defers decorative work (heavy canvas) until the page has finished loading
 * AND the browser is idle. Waiting on `load` matters: starting an animation
 * loop while React is still hydrating competes for the main thread and shows
 * up directly as blocking time.
 */
export function useIdle(timeout = 2000) {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let idleId;
    let cancelled = false;

    const schedule = () => {
      if (cancelled) return;
      if (typeof requestIdleCallback === 'function') {
        idleId = requestIdleCallback(() => setIdle(true), { timeout });
      } else {
        idleId = setTimeout(() => setIdle(true), 800);
      }
    };

    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', schedule);
      if (typeof cancelIdleCallback === 'function') cancelIdleCallback(idleId);
      clearTimeout(idleId);
    };
  }, [timeout]);

  return idle;
}

/** Locks body scroll while an overlay is open, without layout shift. */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [locked]);
}
