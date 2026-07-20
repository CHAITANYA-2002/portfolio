import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { useReducedMotion } from '../lib/hooks';
import { RevealGroup } from '../components/ui';

const NOTES = {
  'AI Products Shipped': 'Delivered end to end — scoped, built, deployed. Not prototypes.',
  'Reduction in Loan Defaults': 'A credit model that changed an actual risk outcome, not an accuracy score.',
  'Pre-launch Bug Resolution': 'Release quality owned across eight CRM feature launches.',
  Experience: 'Across AI, data science, release quality, cloud, and product delivery.',
};

const DURATION = 1300;
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

/**
 * Counts up once, on first entry. Snaps straight to the value if the element
 * is already above the fold — otherwise scroll restoration, a deep link, or a
 * jump past the section leaves the number stuck at zero forever.
 */
function Counter({ value, suffix }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    let frame = 0;
    let done = false;

    const finish = () => setShown(value);

    const run = () => {
      if (done) return;
      done = true;
      if (reduced) {
        finish();
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / DURATION, 1);
        setShown(Math.round(easeOutExpo(t) * value));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const settleIfPassed = () => {
      if (done || node.getBoundingClientRect().bottom >= 0) return false;
      done = true;
      finish();
      return true;
    };

    // Already scrolled past on mount — show the result, don't animate
    // something nobody can see.
    if (settleIfPassed()) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) run();
        else settleIfPassed();
        if (done) observer.disconnect();
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(node);

    /* A jump that skips the element entirely (hash deep-link, scroll
       restoration) never crosses the threshold, so no observer callback ever
       fires. Watch scrolling until this counter has settled, then stop. */
    const onScroll = () => {
      if (settleIfPassed()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [value, reduced]);

  return (
    <span ref={ref} className="readout">
      {shown}
      <span className="text-[var(--color-brass)]">{suffix}</span>
    </span>
  );
}

export default function Signals() {
  return (
    <section
      aria-label="Key outcomes"
      className="border-y border-[var(--color-line-1)] bg-[var(--color-ink-1)]"
    >
      <RevealGroup className="shell grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
        {portfolioData.metrics.map((metric) => (
          <RevealGroup.Item
            key={metric.label}
            className="group relative py-10 sm:px-7 sm:first:pl-0 sm:last:pr-0 lg:py-14
                       border-b border-[var(--color-line-1)] last:border-b-0
                       sm:[&:nth-child(3)]:border-b-0 sm:[&:nth-child(4)]:border-b-0
                       sm:odd:border-r lg:border-b-0 lg:odd:border-r-0
                       lg:[&:not(:last-child)]:border-r lg:[&:not(:first-child)]:pl-7"
          >
            <Counter value={metric.value} suffix={metric.suffix} />
            <p className="mt-3 text-sm font-medium text-[var(--color-text-1)]">{metric.label}</p>
            <p className="mt-2 max-w-[34ch] text-[13px] leading-relaxed text-[var(--color-text-3)]">
              {NOTES[metric.label]}
            </p>
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-px w-0 bg-[var(--color-brass)] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
            />
          </RevealGroup.Item>
        ))}
      </RevealGroup>
    </section>
  );
}
