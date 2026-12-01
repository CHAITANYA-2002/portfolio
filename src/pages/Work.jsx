import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { projectMeta } from '../data/showcase';
import { galleries } from '../data/caseStudies';
import WorkHero from '../components/work/WorkHero';
import WorkGallery from '../components/work/WorkGallery';
import NextProject from '../components/work/NextProject';
import { Approach, Built, HardPart, Impact, Results, Stack } from '../components/work/WorkStory';
import useSpotlight from '../components/apple/useSpotlight';

const FALLBACK_META = { tags: [], accent: '#2997ff' };
const SITE = 'https://chaitanyakhurana.com';

const NotFound = () => (
  <div className="apple flex min-h-screen flex-col items-center justify-center px-6 text-center">
    <p className="a-eyebrow">Project not found</p>
    <h1 className="a-headline mt-3">That build isn’t here.</h1>
    <Link to="/#projects" className="a-btn mt-8">
      See all projects
    </Link>
  </div>
);

// One page per project: the problem, the product screen by screen, the hard part, the build.
const Work = () => {
  useSpotlight();
  const { id } = useParams();
  const { projects } = portfolioData;
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return <NotFound />;

  const project = projects[index];
  const meta = projectMeta[project.id] ?? FALLBACK_META;
  const next = projects[(index + 1) % projects.length];
  const nextMeta = projectMeta[next.id] ?? FALLBACK_META;
  const name = project.title.split(' — ')[0];
  const image = meta.image ?? galleries[project.id]?.[0]?.src;

  return (
    <div className="apple a-grain overflow-x-clip" style={{ '--edge': meta.accent }}>
      <Helmet>
        <title>{`${name} — ${project.outcome} | Chaitanya Khurana`}</title>
        <meta name="description" content={project.impact} />
        <meta property="og:title" content={`${name} — ${project.outcome}`} />
        <meta property="og:description" content={project.impact} />
        {image && <meta property="og:image" content={`${SITE}${image}`} />}
      </Helmet>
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
