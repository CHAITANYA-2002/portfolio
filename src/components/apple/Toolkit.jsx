import { portfolioData } from '../../data/portfolio';
import Reveal from './Reveal';
import MaskedText from './motion/MaskedText';

const MUTED = 'text-[var(--a-muted)]';

// Every tool named across the projects and roles, de-duplicated.
const allTools = [
  ...new Set([
    ...portfolioData.projects.flatMap((project) => project.techStack),
    ...portfolioData.experience.flatMap((job) => job.techStack),
  ]),
];

const half = Math.ceil(allTools.length / 2);
const rows = [allTools.slice(0, half), allTools.slice(half)];

const MarqueeRow = ({ items, reverse, speed }) => (
  <div className="a-marquee" data-reverse={reverse} style={{ '--speed': speed }}>
    {[0, 1].map((copy) => (
      <div key={copy} className="a-marquee-track" aria-hidden={copy === 1 ? 'true' : undefined}>
        {items.map((tool) => (
          <span key={tool} className="a-chip px-4 py-2 text-[15px] text-white/85">{tool}</span>
        ))}
      </div>
    ))}
  </div>
);

// Spec-sheet style toolkit: a moving wall of tools, then every skill by group.
const Toolkit = () => {
  const groups = Object.entries(portfolioData.skills);

  return (
    <section id="toolkit" className="a-section">
      <Reveal className="a-shell mb-14 text-center">
        <p className="a-eyebrow">Toolkit</p>
        <MaskedText
          className="a-headline mx-auto mt-3 max-w-[16ch]"
          parts={[{ text: `${allTools.length} tools, used for real.` }, { text: 'Not just listed.', className: MUTED }]}
        />
        <p className="mx-auto mt-5 max-w-[48ch] text-[15px] text-[var(--a-muted)]">
          Every name below shipped inside a real project or role on this page.
        </p>
      </Reveal>

      <Reveal className="space-y-3">
        <MarqueeRow items={rows[0]} reverse={false} speed="70s" />
        <MarqueeRow items={rows[1]} reverse speed="80s" />
      </Reveal>

      <div className="a-shell mt-20">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map(([group, skills], index) => (
            <Reveal key={group} delay={index * 0.06}>
              <p className="a-mono">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-[19px] font-bold leading-tight tracking-[-0.02em] text-white">{group}</h3>
              <ul className="mt-4">
                {skills.map((skill) => (
                  <li key={skill} className="border-t border-white/[0.07] py-2.5 text-[14px] text-[var(--a-soft)]">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Toolkit;
