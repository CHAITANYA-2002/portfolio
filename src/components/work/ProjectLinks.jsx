import { Link } from 'react-router-dom';

// Shown instead of links when there is nothing public to open: client work
// under NDA, or a client site that is offline for now.
const PrivateNote = ({ project }) => (
  <div className="flex flex-col items-center gap-4">
    <p className="max-w-[46ch] text-center text-[15px] leading-relaxed text-[var(--a-soft)]">
      {project.confidential
        ? 'Client work under NDA. The client’s name, code and screens stay private; I can walk you through how it was built on a call.'
        : (project.privateNote ?? 'No public link right now. I can walk you through it on a call.')}
    </p>
    <Link to="/#contact" className="a-btn a-btn-ghost">
      Ask for a walkthrough <span aria-hidden="true">›</span>
    </Link>
  </div>
);

// The ways to see a project for yourself: live product, product tour, code.
const ProjectLinks = ({ project, className = 'justify-center' }) => {
  const links = [
    project.liveUrl && {
      href: project.liveUrl,
      label: 'Open live',
      primary: true,
    },
    project.tourUrl && {
      href: project.tourUrl,
      label: 'Full product tour',
      primary: !project.liveUrl,
    },
    project.repoUrl && {
      href: project.repoUrl,
      label: 'Code & write-up',
      primary: false,
    },
  ].filter(Boolean);

  if (links.length === 0) return <PrivateNote project={project} />;

  return (
    <div>
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={`a-btn ${link.primary ? '' : 'a-btn-ghost'}`}
          >
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
      {project.liveNote && <p className="mt-4 text-center text-[13px] text-[var(--a-muted)]">{project.liveNote}</p>}
    </div>
  );
};

export default ProjectLinks;
