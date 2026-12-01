// The ways to see a project for yourself: live product, product tour, code.
const ProjectLinks = ({ project, className = 'justify-center' }) => {
  const links = [
    project.liveUrl && { href: project.liveUrl, label: 'Open live', primary: true },
    project.tourUrl && { href: project.tourUrl, label: 'Full product tour', primary: !project.liveUrl },
    project.repoUrl && { href: project.repoUrl, label: 'Code & write-up', primary: false },
  ].filter(Boolean);

  if (links.length === 0) {
    return <p className={`flex text-[15px] text-[var(--a-muted)] ${className}`}>Private build. Walkthrough on request.</p>;
  }

  return (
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
  );
};

export default ProjectLinks;
