import { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../lib/reveal';
import { SectionHead, TagRow } from '../components/ui';

/**
 * Fills the timeline rail as the section passes through the viewport.
 * One rAF-throttled listener writing a transform — no React render per frame.
 */
function useRailFill(containerRef, fillRef) {
  useEffect(() => {
    const container = containerRef.current;
    const fill = fillRef.current;
    if (!container || !fill) return undefined;

    let queued = false;

    const update = () => {
      queued = false;
      const rect = container.getBoundingClientRect();
      const start = window.innerHeight * 0.65;
      const end = window.innerHeight * 0.55;
      const travel = rect.height - end + start;
      const ratio = travel > 0 ? (start - rect.top) / travel : 0;
      const clamped = Math.max(0, Math.min(ratio, 1));
      fill.style.transform = `scaleY(${clamped.toFixed(4)})`;
      fill.style.opacity = clamped > 0.005 ? '1' : '0';
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef, fillRef]);
}

/** One timeline entry. Split out so it can own a reveal ref. */
function Role({ exp }) {
  const ref = useReveal();

  return (
    <li
      ref={ref}
      className="reveal group relative grid grid-cols-[auto_1fr] gap-x-6 pb-14 last:pb-0 md:grid-cols-[9rem_auto_1fr]"
    >
      {/* Duration — its own column on desktop, inline on mobile. */}
      <p className="mono-label hidden pt-1 md:block md:pr-6 md:text-right">{exp.duration}</p>

      {/* Node */}
      <span className="relative mt-1.5 block h-[15px] w-[15px] shrink-0">
        <span className="absolute inset-0 rounded-full border border-[var(--color-line-3)] bg-[var(--color-ink-0)] transition-colors duration-300 group-hover:border-[var(--color-brass)]" />
        <span className="absolute inset-[4px] rounded-full bg-[var(--color-brass)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </span>

      <div className="min-w-0 pb-2">
        <p className="mono-label mb-2 md:hidden">{exp.duration}</p>

        <h3 className="subheading text-[var(--color-text-1)]">{exp.role}</h3>
        <p className="mt-1 text-sm font-medium text-[var(--color-brass)]">{exp.company}</p>
        <p className="mt-3 max-w-[62ch] text-[var(--color-text-2)]">{exp.summary}</p>

        <ul className="m-0 mt-6 list-none space-y-2.5 p-0">
          {exp.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-2)]">
              <span
                aria-hidden="true"
                className="mt-[9px] h-px w-3 shrink-0 bg-[var(--color-brass)] opacity-60"
              />
              {bullet}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TagRow items={exp.techStack} label="Stack" lit />
          <TagRow items={[...exp.hardSkills, ...exp.softSkills].slice(0, 5)} label="Focus" />
        </div>
      </div>
    </li>
  );
}

export default function Journey() {
  const railRef = useRef(null);
  const fillRef = useRef(null);
  useRailFill(railRef, fillRef);

  return (
    <section id="journey" className="section shell scroll-mt-24">
      <SectionHead
        index="02"
        kicker="Experience"
        title="Engineer, then analyst, then the one accountable for the outcome."
        copy="Every role added a layer: cloud foundations at Microsoft, applied ML at Aru, release quality at Cyntexa, and now full ownership of AI products end to end."
      />

      <div ref={railRef} className="relative">
        {/* Rail — fills as you scroll through the section. */}
        <div
          aria-hidden="true"
          /* Node column starts after the 9rem duration column plus the 1.5rem
             grid gap; +7px centres the line under the 15px node. */
          className="absolute bottom-0 left-[7px] top-2 w-px bg-[var(--color-line-1)] md:left-[calc(9rem+1.5rem+7px)]"
        >
          <div
            ref={fillRef}
            className="h-full w-full origin-top scale-y-0 bg-gradient-to-b from-[var(--color-brass)] to-[rgba(199,178,122,0.25)] opacity-0 transition-opacity duration-300"
          />
        </div>

        <ol className="m-0 list-none p-0">
          {portfolioData.experience.map((exp) => (
            <Role key={`${exp.company}-${exp.duration}`} exp={exp} />
          ))}
        </ol>
      </div>
    </section>
  );
}
