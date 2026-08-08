import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useReveal, useRevealSpotlight } from '../lib/reveal';
import { SectionHead, TagRow } from '../components/ui';

/* ── Featured case study ──────────────────────────────────────
   Editorial card: a real headline metric carries the top, an oversized
   ghost numeral gives it weight, and a brass rule draws across on hover.
   Replaced the generated node-graph — abstract fake data-viz read as
   filler; a genuine result reads as a portfolio. */
export function FeatureCard({ project, index }) {
  const { ref, onPointerMove } = useRevealSpotlight((index % 3) * 80);
  const headline = project.results?.[0];

  return (
    <article
      ref={ref}
      onPointerMove={onPointerMove}
      className="reveal spotlight group relative flex min-h-[19rem] flex-col overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--color-line-3)] md:p-8"
    >
      {/* brass rule that draws across the top on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      {/* oversized ghost index */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[7rem] font-semibold leading-none text-[var(--color-text-1)] opacity-[0.04] transition-opacity duration-500 group-hover:opacity-[0.07]"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <p className="mono-label mono-label--brass relative">{project.outcome}</p>

      {/* headline metric — the thing that makes it read as real work */}
      {headline && (
        <p className="relative mt-4 font-display text-[var(--step-4)] font-semibold leading-none tracking-[-0.02em] text-[var(--color-text-1)]">
          {headline.value}
        </p>
      )}

      <h3 className="relative mt-4 text-[var(--step-2)] font-semibold leading-snug tracking-[-0.01em] text-[var(--color-text-1)]">
        <Link to={`/work/${project.id}`} className="after:absolute after:inset-0">
          {project.title}
        </Link>
      </h3>

      <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--color-text-2)]">
        {headline?.label ?? project.problem}
      </p>

      <div className="relative mt-auto flex items-end justify-between gap-4 pt-6">
        <TagRow items={project.techStack.slice(0, 3)} />
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--color-line-2)] text-[var(--color-brass)] transition-[transform,border-color,background] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[var(--color-brass)] group-hover:bg-[rgba(199,178,122,0.08)] group-hover:translate-x-0.5"
        >
          →
        </span>
      </div>
    </article>
  );
}

/* ── Compact index row ────────────────────────────────────── */
export function ProjectRow({ project, index }) {
  const ref = useReveal(Math.min(index * 45, 260));

  return (
    <li ref={ref} className="reveal group relative border-b border-[var(--color-line-1)]">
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
    </li>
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
