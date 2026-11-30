import { portfolioData } from '../../data/portfolio';
import BrandMark from './BrandMark';
import Reveal from './Reveal';
import { motion } from 'framer-motion';
import MaskedText from './motion/MaskedText';
import { EASE_OUT } from './motion/ease';

const MUTED = 'text-[var(--a-muted)]';

const companyVendors = [
  ['microsoft', 'microsoft'],
  ['celebal', 'celebal'],
  ['cyntexa', 'cyntexa'],
  ['aru technologies', 'aru'],
];

const vendorFor = (company) => companyVendors.find(([match]) => company.toLowerCase().includes(match))?.[1];

const monogramFor = (company) =>
  company
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('');

// "Fintech: built X" renders the short lead-in before the colon in bold.
const Bullet = ({ text }) => {
  const match = text.match(/^([A-Z][\w &-]{1,28}): (.+)$/);
  if (!match) return text;
  return (
    <span>
      <strong className="font-semibold text-white">{match[1]}:</strong> {match[2]}
    </span>
  );
};

const Role = ({ job, index, isLast }) => (
  <Reveal as="li" delay={index * 0.04} className="relative grid gap-4 pb-14 md:grid-cols-[190px_1fr] md:gap-10">
    <div className="flex items-center gap-3 md:block">
      <p className="text-sm text-[var(--a-muted)]">{job.duration}</p>
      {index === 0 && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#30d158]/12 px-2.5 py-0.5 text-[12px] font-medium text-[#30d158] md:mt-2">
          <span className="a-live-dot h-1.5 w-1.5" aria-hidden="true" /> Now
        </span>
      )}
    </div>

    <div className="relative pl-12">
      <span className="absolute left-0 top-0">
        <BrandMark vendor={vendorFor(job.company)} label={monogramFor(job.company)} className="h-8 w-8" />
      </span>
      {!isLast && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ duration: 1.6, ease: EASE_OUT }}
          className="absolute left-[15px] top-11 -bottom-14 w-px origin-top bg-gradient-to-b from-[var(--a-blue)] via-white/20 to-white/[0.03]"
        />
      )}
      <h3 className="text-[22px] font-bold leading-tight tracking-[-0.025em] text-white md:text-[26px]">{job.company}</h3>
      <p className="mt-1 text-[16px] text-[var(--a-soft)]">{job.role}</p>
      <p className="mt-3 text-[15px] italic text-[var(--a-muted)]">{job.summary}</p>
      <ul className="mt-4 space-y-2">
        {job.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3 text-[16px] leading-relaxed text-white/90">
            <span aria-hidden="true" className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-[var(--a-blue)]" />
            <Bullet text={bullet} />
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {job.techStack.map((tech) => (
          <span key={tech} className="a-chip px-2.5 py-1 text-[12px]">{tech}</span>
        ))}
      </div>
    </div>
  </Reveal>
);

// Experience as a timeline: every role, every result, every tool.
const Journey = () => {
  const roles = portfolioData.experience;

  return (
    <section id="journey" className="a-section">
      <div className="a-shell">
        <Reveal className="mb-16 text-center">
          <p className="a-eyebrow">Journey</p>
          <MaskedText
            className="a-headline mx-auto mt-3 max-w-[16ch]"
            parts={[{ text: 'Engineer. Data scientist.' }, { text: 'Product builder.', className: MUTED }]}
          />
          <p className="mx-auto mt-5 max-w-[46ch] text-[15px] text-[var(--a-muted)]">
            {roles.length} roles since 2021 — from a C++ internship at STPI and Azure at Microsoft to running my own product work.
          </p>
        </Reveal>

        <ol className="mx-auto max-w-[940px]">
          {roles.map((job, index) => (
            <Role key={`${job.company}-${job.duration}`} job={job} index={index} isLast={index === roles.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Journey;
