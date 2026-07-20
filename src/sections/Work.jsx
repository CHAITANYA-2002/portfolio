import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { EASE, viewportOnce } from '../lib/motion';
import { useSpotlight } from '../lib/hooks';
import { SectionHead, TagRow } from '../components/ui';
import ProjectSignature from '../components/ProjectSignature';

/* ── Featured case study ──────────────────────────────────── */
export function FeatureCard({ project, index }) {
  const { ref, onPointerMove } = useSpotlight();

  return (
    <motion.article
      ref={ref}
      onPointerMove={onPointerMove}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: EASE }}
      className="spotlight group relative flex flex-col overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] transition-colors duration-300 hover:border-[var(--color-line-3)]"
    >
      <div className="relative h-40 overflow-hidden border-b border-[var(--color-line-1)] bg-[var(--color-ink-1)]">
        <ProjectSignature
          id={project.id}
          className="h-full w-full opacity-55 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:opacity-100"
        />
        <span className="mono-label absolute left-5 top-4">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="mono-label mono-label--brass">{project.outcome}</p>

        <h3 className="subheading mt-3 text-[var(--color-text-1)]">
          <Link to={`/work/${project.id}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-text-2)]">
          {project.problem}
        </p>

        <div className="mt-6 flex flex-1 items-end justify-between gap-4">
          <TagRow items={project.techStack.slice(0, 3)} />
          <span
            aria-hidden="true"
            className="shrink-0 text-[var(--color-brass)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
          >
            →
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Compact index row ────────────────────────────────────── */
export function ProjectRow({ project, index }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: EASE }}
      className="group relative border-b border-[var(--color-line-1)]"
    >
      <Link
        to={`/work/${project.id}`}
        className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 md:grid-cols-[3rem_1.4fr_1fr_auto] md:gap-6"
      >
        <span className="mono-label">{String(index + 1).padStart(2, '0')}</span>

        <span className="min-w-0">
          <span className="block truncate font-medium text-[var(--color-text-1)] transition-colors group-hover:text-[var(--color-brass)]">
            {project.title}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-[var(--color-text-3)] md:hidden">
            {project.outcome}
          </span>
        </span>

        <span className="hidden truncate text-sm text-[var(--color-text-3)] md:block">
          {project.outcome}
        </span>

        <span
          aria-hidden="true"
          className="text-[var(--color-text-3)] transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-[var(--color-brass)]"
        >
          →
        </span>
      </Link>
    </motion.li>
  );
}

/* ── Home section ─────────────────────────────────────────── */
export default function WorkSection() {
  const featured = portfolioData.projects.filter((p) => p.featured);
  const rest = portfolioData.projects.filter((p) => !p.featured);

  return (
    <section id="work" className="section shell scroll-mt-24">
      <SectionHead
        index="01"
        kicker="Selected work"
        title="Systems that earned their place in production."
        copy="Eleven builds across fintech decisioning, LLM orchestration, healthcare operations and edge AI. Each one opens into a full case study — problem, approach, the hard part, and what actually shipped."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {featured.map((project, i) => (
          <FeatureCard key={project.id} project={project} index={i} />
        ))}
      </div>

      <div className="mt-16">
        <p className="mono-label mb-2">Also in the archive</p>
        <ul className="m-0 list-none border-t border-[var(--color-line-1)] p-0">
          {rest.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i + featured.length} />
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <Link to="/work" className="link-draw">
          Browse every case study <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
