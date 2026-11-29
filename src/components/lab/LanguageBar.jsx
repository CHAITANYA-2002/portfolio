import { motion } from 'framer-motion';
import { fallbackLanguageColor, languageColors } from '../../data/labNotes';

// GitHub-style stacked bar of how many repos use each language.
const LanguageBar = ({ repos }) => {
  const counts = repos.reduce((acc, repo) => {
    const key = repo.language ?? 'Other';
    return { ...acc, [key]: (acc[key] ?? 0) + 1 };
  }, {});
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = repos.length || 1;

  return (
    <div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]" role="img" aria-label="Languages across repositories">
        {entries.map(([language, count], index) => (
          <motion.span
            key={language}
            initial={{ width: 0 }}
            animate={{ width: `${(count / total) * 100}%` }}
            transition={{ duration: 1, delay: 0.2 + index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="h-full border-r border-black/60 last:border-r-0"
            style={{ background: languageColors[language] ?? fallbackLanguageColor }}
          />
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {entries.map(([language, count]) => (
          <li key={language} className="flex items-center gap-2 text-[13px] text-[var(--a-soft)]">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: languageColors[language] ?? fallbackLanguageColor }} />
            <span className="text-white">{language}</span>
            <span className="tabular-nums text-[var(--a-muted)]">{Math.round((count / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LanguageBar;
