import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BrowserFrame from './BrowserFrame';

const stagger = (index) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.06 + index * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] },
});

// Stand-in visual for projects without a public screen: the outcome as a poster.
export const Poster = ({ project, accent }) => (
  <div
    className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[14px] border border-white/10 p-7 md:p-9"
    style={{ background: `radial-gradient(120% 90% at 85% 0%, ${accent}38, transparent 55%), radial-gradient(90% 80% at 0% 100%, ${accent}1f, transparent 60%), #0c0c0e` }}
  >
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-[0.18]"
      style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)', backgroundSize: '36px 36px' }}
    />
    <p className="a-mono relative" style={{ color: accent }}>
      {project.confidential ? 'Client work · Under NDA' : project.hardSkills.slice(0, 3).join(' · ')}
    </p>
    <div className="relative">
      <p className="text-[34px] font-bold leading-[1.02] tracking-[-0.04em] text-white md:text-[52px]">{project.outcome}</p>
      <p className="mt-3 max-w-[44ch] text-[15px] text-white/60">{project.problem}</p>
    </div>
  </div>
);

const StackGroup = ({ label, items }) => (
  <div className="grid gap-2 sm:grid-cols-[64px_1fr] sm:items-baseline">
    <span className="a-mono">{label}</span>
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span key={item} className="a-chip px-2.5 py-1 text-[12px]">{item}</span>
      ))}
    </div>
  </div>
);

const ProjectPanel = ({ project, meta, index }) => (
  <motion.article
    key={project.id}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    className="p-6 md:p-10"
    style={{ '--edge': meta.accent }}
  >
    <motion.div {...stagger(0)} className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="a-mono" style={{ color: meta.accent }}>Project {String(index + 1).padStart(2, '0')}</span>
      {meta.tags.map((tag) => (
        <span key={tag} className="a-chip px-2.5 py-0.5 text-[12px]">{tag}</span>
      ))}
      {project.confidential && <span className="a-chip px-2.5 py-0.5 text-[12px] text-white">🔒 Under NDA</span>}
    </motion.div>

    <motion.div {...stagger(1)} className="mt-4 flex flex-wrap items-end justify-between gap-4">
      <h3 className="max-w-[20ch] text-[30px] font-bold leading-[1.05] tracking-[-0.035em] text-white md:text-[40px]">
        {project.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        <Link to={`/work/${project.id}`} className="a-btn min-h-[44px] md:min-h-[38px] px-4 text-[15px]">
          Full case study <span aria-hidden="true">→</span>
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="a-btn a-btn-ghost min-h-[44px] md:min-h-[38px] px-4 text-[15px]">
            Open live <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.tourUrl && (
          <a href={project.tourUrl} target="_blank" rel="noreferrer" className="a-btn a-btn-ghost min-h-[44px] md:min-h-[38px] px-4 text-[15px]">
            Product tour <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="a-btn a-btn-ghost min-h-[44px] md:min-h-[38px] px-4 text-[15px]">
            Code &amp; write-up <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </motion.div>

    {project.liveNote && <p className="mt-3 text-[13px] text-[var(--a-muted)]">{project.liveNote}</p>}

    <motion.div {...stagger(2)} className="mt-8">
      {meta.image ? (
        <BrowserFrame src={meta.image} alt={`${project.title} live screen`} url={meta.urlLabel} />
      ) : (
        <Poster project={project} accent={meta.accent} />
      )}
    </motion.div>

    <motion.dl {...stagger(3)} className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/[0.08] sm:grid-cols-3">
      {project.results.map((result) => (
        <div key={result.label} className="bg-[#0d0d0f] px-5 py-5">
          <dt className="text-[24px] font-bold leading-none tracking-[-0.03em] text-white">{result.value}</dt>
          <dd className="mt-2 text-[13px] text-[var(--a-muted)]">{result.label}</dd>
        </div>
      ))}
    </motion.dl>

    <motion.div {...stagger(4)} className="mt-9 grid gap-8 md:grid-cols-2">
      <div>
        <p className="a-mono">The problem</p>
        <p className="a-body mt-2 text-[15px]">{project.problem}</p>
      </div>
      <div>
        <p className="a-mono">The approach</p>
        <p className="a-body mt-2 text-[15px]">{project.approach}</p>
      </div>
    </motion.div>

    {project.challenge && (
      <motion.div
        {...stagger(5)}
        className="mt-8 rounded-2xl border p-6"
        style={{ borderColor: `${meta.accent}40`, background: `linear-gradient(135deg, ${meta.accent}14, transparent 60%)` }}
      >
        <p className="a-mono" style={{ color: meta.accent }}>◈ The hard part</p>
        <p className="mt-2 text-[16px] leading-relaxed text-white/90">{project.challenge}</p>
      </motion.div>
    )}

    <motion.div {...stagger(6)} className="mt-9">
      <p className="a-mono">What I built</p>
      <ul className="mt-3 space-y-3">
        {project.highlights.map((line) => (
          <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-[var(--a-soft)]">
            <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: meta.accent }} />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </motion.div>

    <motion.div {...stagger(7)} className="mt-9 space-y-3 border-t border-white/[0.08] pt-7">
      <StackGroup label="Build" items={project.techStack} />
      <StackGroup label="Core" items={project.hardSkills} />
      <StackGroup label="Lead" items={project.softSkills} />
    </motion.div>
  </motion.article>
);

export default ProjectPanel;
