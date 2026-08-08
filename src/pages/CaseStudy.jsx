import { Link, useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../lib/reveal';
import { Reveal, TagRow, Magnetic } from '../components/ui';
import NotFound from './NotFound';

function Block({ label, children, className = '' }) {
  return (
    <Reveal className={`grid gap-3 border-t border-[var(--color-line-1)] pt-7 md:grid-cols-[10rem_1fr] md:gap-10 ${className}`}>
      <p className="mono-label md:pt-1">{label}</p>
      <div className="min-w-0">{children}</div>
    </Reveal>
  );
}

export default function CaseStudy() {
  const { id } = useParams();
  const headRef = useReveal();
  const plateRef = useReveal(120);
  const index = portfolioData.projects.findIndex((p) => p.id === id);

  if (index === -1) return <NotFound />;

  const project = portfolioData.projects[index];
  const next = portfolioData.projects[(index + 1) % portfolioData.projects.length];

  return (
    <article className="pt-28 md:pt-36">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="shell">
        <div ref={headRef} className="reveal">
          <Link to="/work" className="mono-label transition-colors hover:text-[var(--color-brass)]">
            ← All case studies
          </Link>

          <p className="mono-label mono-label--brass mt-10">{project.outcome}</p>

          {/* One step down from the home hero — case-study titles are long
              and three lines at full display size dominates the page. */}
          <h1 className="display mt-5 max-w-[18ch] text-[var(--step-6)] text-[var(--color-text-1)]">
            {project.title}
          </h1>

          <p className="lede mt-7">{project.impact}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Magnetic>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-primary"
                >
                  View live <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
            )}
            <a
              href="https://github.com/CHAITANYA-2002"
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Cover plate — a typographic band, not a fake graphic. The headline
            metric carries it; a spec column grounds it. */}
        <div
          ref={plateRef}
          className="reveal relative mt-14 grid gap-8 overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-1)] p-8 md:grid-cols-[1.4fr_1fr] md:items-center md:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(199,178,122,0.12),transparent_70%)]"
          />
          {project.results?.[0] && (
            <div className="relative">
              <p className="font-display text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[0.9] tracking-[-0.03em] text-[var(--color-text-1)]">
                {project.results[0].value}
              </p>
              <p className="mono-label mt-4">{project.results[0].label}</p>
            </div>
          )}
          <dl className="relative grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--color-line-1)] pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <div>
              <dt className="mono-label">Primary stack</dt>
              <dd className="mt-1 text-sm text-[var(--color-text-1)]">{project.techStack[0]}</dd>
            </div>
            <div>
              <dt className="mono-label">Domain</dt>
              <dd className="mt-1 text-sm text-[var(--color-text-1)]">{project.hardSkills[0]}</dd>
            </div>
            <div>
              <dt className="mono-label">Discipline</dt>
              <dd className="mt-1 text-sm text-[var(--color-text-1)]">{project.softSkills[0]}</dd>
            </div>
            <div>
              <dt className="mono-label">Status</dt>
              <dd className="mt-1 text-sm text-[var(--color-brass)]">
                {project.liveUrl ? 'Live' : 'Case study'}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* ── Results ─────────────────────────────────────────── */}
      {project.results && (
        <section aria-label="Outcomes" className="shell mt-14">
          <div className="grid gap-px overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-1)] sm:grid-cols-3">
            {project.results.map((r, i) => (
              <Reveal key={r.label} delay={i * 0.08} className="bg-[var(--color-ink-2)] p-6 md:p-8">
                <p className="font-display text-[var(--step-3)] font-semibold leading-tight text-[var(--color-brass)]">
                  {r.value}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-2)]">{r.label}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── Narrative ───────────────────────────────────────── */}
      <div className="shell mt-20 space-y-10 pb-4">
        <Block label="Problem">
          <p className="text-[var(--step-1)] leading-relaxed text-[var(--color-text-2)]">
            {project.problem}
          </p>
        </Block>

        <Block label="Approach">
          <p className="prose-muted">{project.approach}</p>
        </Block>

        {project.challenge && (
          <Block label="The hard part">
            <p className="border-l border-[var(--color-brass)] pl-5 text-[var(--step-1)] italic leading-relaxed text-[var(--color-text-1)]">
              {project.challenge}
            </p>
          </Block>
        )}

        {project.highlights?.length > 0 && (
          <Block label="What shipped">
            <ol className="m-0 list-none space-y-5 p-0">
              {project.highlights.map((line, i) => (
                <Reveal
                  as="li"
                  key={line}
                  delay={Math.min(i * 0.06, 0.3)}
                  className="grid grid-cols-[2rem_1fr] gap-2"
                >
                  <span className="mono-label pt-1">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed text-[var(--color-text-2)]">{line}</span>
                </Reveal>
              ))}
            </ol>
          </Block>
        )}

        <Block label="Stack">
          <div className="space-y-5">
            <TagRow items={project.techStack} label="Build" lit />
            <TagRow items={project.hardSkills} label="Engineering" />
            <TagRow items={project.softSkills} label="Product" />
          </div>
        </Block>
      </div>

      {/* ── Next ────────────────────────────────────────────── */}
      <nav aria-label="Next case study" className="shell mt-20 pb-24">
        <Link
          to={`/work/${next.id}`}
          className="group flex flex-col gap-3 rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-7 transition-colors hover:border-[var(--color-line-3)] md:flex-row md:items-center md:justify-between md:p-10"
        >
          <span>
            <span className="mono-label block">Next case study</span>
            <span className="subheading mt-2 block text-[var(--color-text-1)] transition-colors group-hover:text-[var(--color-brass)]">
              {next.title}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="text-2xl text-[var(--color-brass)] transition-transform duration-300 group-hover:translate-x-2"
          >
            →
          </span>
        </Link>
      </nav>
    </article>
  );
}
