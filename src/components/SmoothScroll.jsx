import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { lenisRef, NAV_OFFSET } from './smoothScrollState';

// Apple-style easing: quick start, long soft landing.
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

/**
 * Inertial smooth scrolling for mouse wheels and trackpads (Windows wheels scroll
 * in 100px steps natively, which reads as choppy). Touch devices keep native
 * scrolling, and anyone who asks for reduced motion gets plain scrolling.
 */
const SmoothScroll = () => {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: easeOutExpo,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      allowNestedScroll: true,
      anchors: { offset: NAV_OFFSET },
      autoRaf: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return null;
};

export default SmoothScroll;
