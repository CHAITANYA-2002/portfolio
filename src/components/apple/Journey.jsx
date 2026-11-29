import { portfolioData } from '../../data/portfolio';
import Reveal from './Reveal';

// Experience as a clean, scannable timeline: role, company, the one number that mattered.
const Journey = () => (
  <section id="journey" className="a-section">
    <div className="a-shell">
      <Reveal className="mb-16 text-center">
        <p className="a-eyebrow">Journey</p>
        <h2 className="a-headline mx-auto mt-3 max-w-[16ch]">
          Engineer. Data scientist. <span className="text-[var(--a-muted)]">Product builder.</span>
        </h2>
      </Reveal>

      <ol className="mx-auto max-w-[920px]">
        {portfolioData.experience.map((job, index) => (
          <Reveal as="li" key={`${job.company}-${job.duration}`} delay={index * 0.04}>
            <div className="a-divider" />
            <div className="grid gap-3 py-9 md:grid-cols-[200px_1fr] md:gap-10">
              <p className="text-sm text-[var(--a-muted)] md:pt-1.5">{job.duration}</p>
              <div>
                <h3 className="text-[22px] font-bold leading-tight tracking-[-0.025em] text-white md:text-[26px]">
                  {job.company}
                </h3>
                <p className="mt-1 text-[17px] text-[var(--a-soft)]">{job.role}</p>
                <p className="a-body mt-4 max-w-[60ch] text-[16px] text-white/90">{job.bullets[0]}</p>
              </div>
            </div>
          </Reveal>
        ))}
        <div className="a-divider" />
      </ol>
    </div>
  </section>
);

export default Journey;
