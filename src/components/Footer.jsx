import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const COLUMNS = [
  {
    heading: 'Site',
    links: [
      ['Case studies', '/work'],
      ['Experience', '/#journey'],
      ['Capabilities', '/#skills'],
      ['Research & IP', '/#research'],
    ],
  },
  {
    heading: 'Elsewhere',
    links: [
      ['GitHub', 'https://github.com/CHAITANYA-2002'],
      ['LinkedIn', 'https://linkedin.com/in/chaitanya-khurana'],
      ['Lab', '/experiments'],
      ['Contact', '/contact'],
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-line-1)] bg-[var(--color-ink-1)]">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <Link
            to="/"
            className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-text-1)]"
          >
            Chaitanya<span className="text-[var(--color-brass)]">.</span>
          </Link>
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[var(--color-text-2)]">
            {portfolioData.role}. Building AI and data products that a business can measure.
          </p>

          <div className="mt-6 flex gap-2">
            {[
              ['GitHub', 'https://github.com/CHAITANYA-2002', GitHubIcon],
              ['LinkedIn', 'https://linkedin.com/in/chaitanya-khurana', LinkedInIcon],
            ].map(([label, href, Icon]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-[var(--r-sm)] border border-[var(--color-line-1)] text-[var(--color-text-3)] transition-colors hover:border-[var(--color-brass)] hover:text-[var(--color-brass)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <p className="mono-label mb-5">{col.heading}</p>
            <ul className="m-0 list-none space-y-3 p-0">
              {col.links.map(([label, to]) => (
                <li key={label}>
                  {to.startsWith('http') ? (
                    <a
                      href={to}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-sm text-[var(--color-text-2)] transition-colors hover:text-[var(--color-brass)]"
                    >
                      {label}
                    </a>
                  ) : (
                    <Link
                      to={to}
                      className="text-sm text-[var(--color-text-2)] transition-colors hover:text-[var(--color-brass)]"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="shell flex flex-col gap-3 border-t border-[var(--color-line-1)] py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono-label">
          © {year} {portfolioData.name}
        </p>
        <p className="mono-label">
          {portfolioData.location} · Built with React, Vite &amp; Framer Motion
        </p>
      </div>
    </footer>
  );
}
