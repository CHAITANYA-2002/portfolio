import { Link } from 'react-router-dom';
import ScrollScene from '../apple/motion/ScrollScene';
import ProjectLinks from './ProjectLinks';

// Closing slide: try the product, or keep going to the next build.
const NextProject = ({ project, next, nextMeta }) => (
  <ScrollScene kind="grow" as="section" className="a-section pt-0">
    <div className="a-shell">
      <div className="a-tile px-6 py-16 text-center md:px-14 md:py-20">
        <p className="a-eyebrow">See it for yourself</p>
        <p className="a-headline mx-auto mt-3 max-w-[18ch]">{project.title.split(' — ')[0]}</p>
        <div className="mt-9">
          <ProjectLinks project={project} />
        </div>
      </div>

      <Link
        to={`/work/${next.id}`}
        className="a-tile group mt-6 flex flex-col items-start gap-3 px-6 py-10 no-underline md:flex-row md:items-center md:justify-between md:px-14"
        style={{ background: `linear-gradient(120deg, ${nextMeta.accent}24, transparent 60%), var(--a-tile)` }}
      >
        <span>
          <span className="a-mono block" style={{ color: nextMeta.accent }}>Next project</span>
          <span className="a-title mt-2 block text-white">{next.title.split(' — ')[0]}</span>
          <span className="mt-1 block text-[15px] text-[var(--a-muted)]">{next.outcome}</span>
        </span>
        <span aria-hidden="true" className="text-[40px] text-white/60 transition group-hover:translate-x-2 group-hover:text-white">
          →
        </span>
      </Link>

      <p className="mt-10 text-center">
        <Link to="/#projects" className="a-link">
          All projects <span aria-hidden="true">›</span>
        </Link>
      </p>
    </div>
  </ScrollScene>
);

export default NextProject;
