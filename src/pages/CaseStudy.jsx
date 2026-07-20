import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { EASE, viewportOnce } from '../lib/motion';
import { Reveal, TagRow, Magnetic } from '../components/ui';
import ProjectSignature from '../components/ProjectSignature';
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
  const index = portfolioData.projects.findIndex((p) => p.id === id);

  if (index === -1) return <NotFound />;

  const project = portfolioData.projects[index];
  const next = portfolioData.projects[(index + 1) % portfolioData.projects.length];

  return (
    <article className="pt-28 md:pt-36">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="shell">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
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
        </motion.div>

        {/* Signature plate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="relative mt-14 h-52 overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] md:h-72"
        >
          <ProjectSignature id={project.id} className="h-full w-full opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_90%_at_50%_50%,transparent,var(--color-ink-2))]" />
        </motion.div>
      </header>

      {/* ── Results ─────────────────────────────────────────── */}
      {project.results && (
        <section aria-label="Outcomes" className="shell mt-14">
          <div className="grid gap-px overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-1)] sm:grid-cols-3">
            {project.results.map((r, i) => (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className="bg-[var(--color-ink-2)] p-6 md:p-8"
              >
                <p className="font-display text-[var(--step-3)] font-semibold leading-tight text-[var(--color-brass)]">
                  {r.value}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-2)]">{r.label}</p>
              </motion.div>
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
                <motion.li
                  key={line}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.3), ease: EASE }}
                  className="grid grid-cols-[2rem_1fr] gap-2"
                >
                  <span className="mono-label pt-1">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed text-[var(--color-text-2)]">{line}</span>
                </motion.li>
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
