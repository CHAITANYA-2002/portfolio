import { useEffect, useState } from 'react';

/**
 * Returns the id of the section that is crossing the middle of the screen, so the nav can
 * show where the reader is. Returns '' when `enabled` is false (pages without those sections).
 */
const useActiveSection = (ids, enabled) => {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') return undefined;
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    // Entries only report changes, so keep the latest state of every section and pick
    // the first one in the middle band; none means the reader is between sections.
    let inBand = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        inBand = new Map([...inBand, ...entries.map((entry) => [entry.target.id, entry.isIntersecting])]);
        setActive(ids.find((id) => inBand.get(id)) ?? '');
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setActive('');
    };
  }, [ids, enabled]);

  return enabled ? active : '';
};

export default useActiveSection;
