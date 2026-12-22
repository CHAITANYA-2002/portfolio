import { useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { projectMeta } from '../data/showcase';
import { galleries } from '../data/caseStudies';
import WorkHero from '../components/work/WorkHero';
import WorkGallery from '../components/work/WorkGallery';
import NextProject from '../components/work/NextProject';
import { Approach, Built, HardPart, Impact, Results, Stack } from '../components/work/WorkStory';
import useSpotlight from '../components/apple/useSpotlight';
import NotFound from './NotFound';

const FALLBACK_META = { tags: [], accent: '#2997ff' };

// One page per project: the problem, the product screen by screen, the hard part, the build.
const Work = () => {
  useSpotlight();
  const { id } = useParams();
  const { projects } = portfolioData;
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return <NotFound eyebrow="Project not found" title="That build isn’t here." />;

  const project = projects[index];
  const meta = projectMeta[project.id] ?? FALLBACK_META;
  const next = projects[(index + 1) % projects.length];
  const nextMeta = projectMeta[next.id] ?? FALLBACK_META;

  return (
    <div className="apple a-grain overflow-x-clip" style={{ '--edge': meta.accent }}>
      <WorkHero project={project} meta={meta} index={index} />
      <Results results={project.results} />
      <Impact text={project.impact} />
      <Approach text={project.approach} />
      <WorkGallery screens={galleries[project.id]} meta={meta} />
      <HardPart text={project.challenge} accent={meta.accent} />
      <Built highlights={project.highlights} accent={meta.accent} />
      <Stack project={project} />
      <NextProject project={project} next={next} nextMeta={nextMeta} />
    </div>
  );
};

export default Work;
