import { Link } from 'react-router-dom';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { featuredWork, projectMeta } from '../../data/showcase';
import BrowserFrame from './BrowserFrame';
import Reveal from './Reveal';
import MaskedText from './motion/MaskedText';

const MUTED = 'text-[var(--a-muted)]';

const projectsById = Object.fromEntries(portfolioData.projects.map((project) => [project.id, project]));

const BuildNotes = ({ project }) => (
  <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: 'auto', opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    className="overflow-hidden"
  >
    <div className="mx-auto mt-10 grid max-w-[880px] gap-8 text-left md:grid-cols-2">
      <div>
        <p className="text-sm font-semibold text-white">The hard part</p>
        <p className="a-body mt-2 text-[15px]">{project.challenge}</p>
      </div>
      <div>
        <p className="text-sm font-semibold text-white">What I built</p>
        <ul className="mt-2 space-y-2">
          {project.highlights.slice(0, 3).map((point) => (
            <li key={point} className="a-body text-[15px]">{point}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-2 md:col-span-2">
        {project.techStack.map((tech) => (
          <span key={tech} className="a-chip">{tech}</span>
        ))}
      </div>
    </div>
  </motion.div>
);

const WorkTile = ({ item, index }) => {
  const project = projectsById[item.id];
  const [open, setOpen] = useState(false);
  if (!project) return null;
  const accent = projectMeta[item.id]?.accent ?? '#2997ff';

  return (
    <Reveal
      className="a-tile a-spot px-6 pt-14 pb-10 text-center md:px-14 md:pt-20"
      style={{ '--spot': `${accent}1f`, '--edge': accent }}
    >
      <p className="a-eyebrow">{item.eyebrow}</p>
      <MaskedText as="h3" className="a-headline mx-auto mt-3 max-w-[18ch]" parts={[{ text: project.title.split(' — ')[0] }]} />
      <p className="a-lede mx-auto mt-4 max-w-[30ch]">{item.headline}</p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
        <Link to={`/work/${project.id}`} className="a-link">
          Case study <span aria-hidden="true">›</span>
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="a-link">
            Open live <span aria-hidden="true">↗</span>
          </a>
        )}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="a-link cursor-pointer border-0 bg-transparent p-0"
        >
          {open ? 'Hide the build' : 'How it was built'} <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
      </div>

      <AnimatePresence initial={false}>{open && <BuildNotes project={project} />}</AnimatePresence>

      <dl className="mx-auto mt-12 grid max-w-[760px] grid-cols-1 gap-6 sm:grid-cols-3">
        {project.results.map((result) => (
          <div key={result.label}>
            <dt className="text-2xl font-bold tracking-[-0.03em] text-white md:text-[28px]">{result.value}</dt>
            <dd className="mt-1 text-sm text-[var(--a-muted)]">{result.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mx-auto mt-14 max-w-[920px]">
        <BrowserFrame src={item.image} alt={`${project.title} live screen`} url={item.urlLabel} eager={index === 0} />
      </div>
    </Reveal>
  );
};

const FeaturedWork = () => (
  <section id="work" className="a-section pt-10">
    <div className="a-shell">
      <Reveal className="mb-16 text-center md:mb-20">
        <p className="a-eyebrow">Selected work</p>
        <MaskedText
          className="a-headline mx-auto mt-3 max-w-[16ch]"
          parts={[{ text: 'Real products.' }, { text: 'Live right now.', className: MUTED }]}
        />
        <p className="mx-auto mt-5 max-w-[44ch] text-[15px] text-[var(--a-muted)]">
          Three flagships up close. Every other build is one scroll below.
        </p>
      </Reveal>
      <div className="grid gap-6">
        {featuredWork.map((item, index) => (
          <WorkTile key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedWork;
