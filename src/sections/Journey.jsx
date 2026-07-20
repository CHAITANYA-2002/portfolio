import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { EASE, viewportOnce } from '../lib/motion';
import { SectionHead, TagRow } from '../components/ui';

export default function Journey() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 65%', 'end 55%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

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
          <motion.div
            style={{ scaleY, opacity }}
            className="h-full w-full origin-top bg-gradient-to-b from-[var(--color-brass)] to-[rgba(199,178,122,0.25)]"
          />
        </div>

        <ol className="m-0 list-none p-0">
          {portfolioData.experience.map((exp) => (
            <motion.li
              key={`${exp.company}-${exp.duration}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, ease: EASE }}
              className="group relative grid grid-cols-[auto_1fr] gap-x-6 pb-14 last:pb-0 md:grid-cols-[9rem_auto_1fr]"
            >
              {/* Duration — its own column on desktop, inline on mobile. */}
              <p className="mono-label hidden pt-1 md:block md:text-right md:pr-6">{exp.duration}</p>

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
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-2)]"
                    >
                      <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-[var(--color-brass)] opacity-60" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <TagRow items={exp.techStack} label="Stack" lit />
                  <TagRow items={[...exp.hardSkills, ...exp.softSkills].slice(0, 5)} label="Focus" />
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
