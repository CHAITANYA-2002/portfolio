import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fallbackLanguageColor, languageColors } from '../../data/labNotes';
import timeAgo from './timeAgo';

const Highlight = ({ text, query }) => {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-[3px] bg-[#2997ff]/25 px-0.5 text-white">{text.slice(index, index + query.length)}</mark>
      {text.slice(index + query.length)}
    </>
  );
};

const RepoCard = ({ repo, query }) => {
  const color = languageColors[repo.language] ?? fallbackLanguageColor;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="a-tile a-spot flex flex-col p-7"
      style={{ '--spot': `${color}22`, '--edge': color }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-[13px] text-[var(--a-soft)]">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
          {repo.language ?? 'Other'}
        </span>
        <span className="text-[12px] text-[var(--a-muted)]" title={new Date(repo.pushedAt).toLocaleString()}>
          {timeAgo(repo.pushedAt)}
        </span>
      </div>

      <h3 className="mt-5 break-words text-[20px] font-bold tracking-[-0.02em] text-white">
        <Highlight text={repo.name} query={query} />
      </h3>

      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className="a-chip px-2 py-0.5 text-[11px]">{repo.category}</span>
        {repo.homepage && <span className="a-chip border-[#30d158]/30 px-2 py-0.5 text-[11px] text-[#30d158]">Live demo</span>}
        {repo.caseStudy && <span className="a-chip border-[#2997ff]/30 px-2 py-0.5 text-[11px] text-[#2997ff]">Case study</span>}
        {repo.fork && <span className="a-chip px-2 py-0.5 text-[11px]">Fork</span>}
      </div>

      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--a-soft)]">
        {repo.description ? <Highlight text={repo.description} query={query} /> : <span className="text-[var(--a-muted)]">No description yet. The code speaks for itself.</span>}
      </p>

      {repo.topics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 5).map((topic) => (
            <span key={topic} className="a-chip px-2 py-0.5 text-[11px]">#{topic}</span>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-[14px]">
        <a href={repo.url} target="_blank" rel="noreferrer" className="a-link text-[14px]">
          Code <span aria-hidden="true">↗</span>
        </a>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noreferrer" className="a-link text-[14px]">
            Live <span aria-hidden="true">↗</span>
          </a>
        )}
        {repo.caseStudy && (
          <Link to="/#projects" className="a-link text-[14px]">
            Read case study <span aria-hidden="true">›</span>
          </Link>
        )}
        {repo.stars > 0 && <span className="ml-auto text-[12px] text-[var(--a-muted)]">★ {repo.stars}</span>}
      </div>
    </motion.article>
  );
};

export default RepoCard;
