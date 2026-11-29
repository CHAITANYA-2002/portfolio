import { portfolioData } from '../../data/portfolio';
import { moreWorkIds } from '../../data/showcase';
import Reveal from './Reveal';

const projectsById = Object.fromEntries(portfolioData.projects.map((project) => [project.id, project]));

const MoreWork = () => {
  const projects = moreWorkIds.map((id) => projectsById[id]).filter(Boolean);

  return (
    <section className="pb-20 md:pb-28">
      <div className="a-shell">
        <Reveal className="mb-12 text-center">
          <h2 className="a-title">And plenty more under the hood.</h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const lead = project.results[0];
            return (
              <Reveal key={project.id} delay={(index % 3) * 0.06} className="a-tile flex flex-col p-8">
                <p className="text-sm text-[var(--a-muted)]">{project.outcome}</p>
                <h3 className="mt-2 text-[22px] font-bold leading-tight tracking-[-0.025em] text-white">
                  {project.title.split(' — ')[0]}
                </h3>
                <p className="a-body mt-3 flex-1 text-[15px]">{project.impact}</p>
                <div className="mt-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="a-grad text-[28px] font-bold leading-none tracking-[-0.03em]">{lead.value}</p>
                    <p className="mt-1 text-xs text-[var(--a-muted)]">{lead.label}</p>
                  </div>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="a-link text-[15px]">
                      Open <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MoreWork;
