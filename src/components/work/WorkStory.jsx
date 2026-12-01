import Reveal from '../apple/Reveal';
import MaskedText from '../apple/motion/MaskedText';
import ScrollWords from '../apple/motion/ScrollWords';
import ScrollScene from '../apple/motion/ScrollScene';

// Words in the impact line that should pick up the gradient once lit.
const HIGHLIGHT_LIMIT = 3;
const pickHighlights = (text) =>
  text
    .split(' ')
    .map((word) => word.replace(/[^\w’'-]/g, ''))
    .filter((word) => word.length > 7)
    .slice(0, HIGHLIGHT_LIMIT);

export const Results = ({ results }) => (
  <section className="a-section pb-0" aria-label="Results">
    <div className="a-shell">
      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-white/[0.08] sm:grid-cols-3">
        {results.map((result, index) => (
          <Reveal key={result.label} delay={index * 0.08} scale={0.96} className="bg-[#0b0b0d] px-8 py-10 text-center">
            <dt className="text-[40px] font-bold leading-none tracking-[-0.04em] text-white md:text-[52px]">{result.value}</dt>
            <dd className="mx-auto mt-3 max-w-[22ch] text-[15px] text-[var(--a-muted)]">{result.label}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export const Impact = ({ text }) => (
  <section className="a-section" aria-label="What it does">
    <div className="a-shell">
      <p className="a-eyebrow mb-8 text-center">What it does</p>
      <ScrollWords
        text={text}
        highlight={pickHighlights(text)}
        className="mx-auto max-w-[30ch] text-center text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.16] tracking-[-0.03em] text-[#f5f5f7]"
      />
    </div>
  </section>
);

export const Approach = ({ text }) => (
  <section className="a-section pt-0">
    <div className="a-shell">
      <Reveal scale={0.96} className="a-tile mx-auto max-w-[960px] p-8 md:p-14">
        <p className="a-mono">The approach</p>
        <p className="mt-5 text-[clamp(20px,2.2vw,26px)] font-medium leading-[1.45] tracking-[-0.015em] text-white/90">{text}</p>
      </Reveal>
    </div>
  </section>
);

export const HardPart = ({ text, accent }) => {
  if (!text) return null;
  return (
    <ScrollScene kind="curtain" as="section" aria-label="The hard part">
      <div
        className="py-28 text-center md:py-40"
        style={{ background: `radial-gradient(90% 70% at 50% 0%, ${accent}2e, transparent 70%), #0a0a0c` }}
      >
        <div className="a-shell">
        <p className="a-mono" style={{ color: accent }}>◈ The hard part</p>
        <Reveal>
          <p className="mx-auto mt-6 max-w-[34ch] text-[clamp(22px,2.8vw,34px)] font-semibold leading-[1.25] tracking-[-0.03em] text-white">
            {text}
          </p>
        </Reveal>
        </div>
      </div>
    </ScrollScene>
  );
};

export const Built = ({ highlights, accent }) => (
  <section className="a-section">
    <div className="a-shell">
      <Reveal className="mb-14 text-center">
        <p className="a-eyebrow">What I built</p>
        <MaskedText className="a-headline mx-auto mt-3 max-w-[16ch]" parts={[{ text: 'Every piece,' }, { text: 'end to end.', className: 'text-[var(--a-muted)]' }]} />
      </Reveal>
      <ol className="mx-auto grid max-w-[860px] gap-3 p-0">
        {highlights.map((line, index) => (
          <Reveal as="li" key={line} delay={Math.min(index, 4) * 0.05} y={32} className="a-tile flex list-none gap-5 p-6 md:p-7">
            <span className="a-mono mt-[3px] shrink-0" style={{ color: accent }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-[17px] leading-relaxed text-[var(--a-soft)]">{line}</span>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

const StackRow = ({ label, items }) => (
  <div className="grid gap-3 border-t border-white/[0.08] py-6 sm:grid-cols-[140px_1fr] sm:items-baseline">
    <span className="a-mono">{label}</span>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="a-chip px-3 py-1 text-[13px]">{item}</span>
      ))}
    </div>
  </div>
);

export const Stack = ({ project }) => (
  <section className="a-section pt-0">
    <Reveal className="a-shell max-w-[860px]">
      <StackRow label="Built with" items={project.techStack} />
      <StackRow label="Core skills" items={project.hardSkills} />
      <StackRow label="Leadership" items={project.softSkills} />
    </Reveal>
  </section>
);
