import { useEffect } from 'react';

// One pointer listener for the whole page: whichever .a-spot card is under the
// cursor gets --mx / --my set, and its ::before glow follows the pointer.
const useSpotlight = () => {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return undefined;

    let frame = 0;
    const handleMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = event.target instanceof Element ? event.target.closest('.a-spot') : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    };

    document.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', handleMove);
    };
  }, []);
};

export default useSpotlight;
