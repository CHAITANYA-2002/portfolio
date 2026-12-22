// Everything a search engine or link preview needs for each route, in one place.
// Used by the SEO component in the browser and by scripts/prerender.mjs at build time,
// so the static HTML and the running app always say the same thing.
import { portfolioData } from '../data/portfolio.js';
import { projectMeta } from '../data/showcase.js';
import { galleries } from '../data/caseStudies.js';

export const SITE_URL = 'https://chaitanyakhurana.com';
export const SITE_NAME = 'Chaitanya Khurana';
const DEFAULT_IMAGE = { url: `${SITE_URL}/og-card.jpg`, width: 1200, height: 630, alt: 'Chaitanya Khurana portfolio: Idea to launch. Every layer.' };
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const { projects } = portfolioData;

const shortName = (project) => project.title.split(' — ')[0];
const absolute = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: portfolioData.name,
  url: `${SITE_URL}/`,
  image: DEFAULT_IMAGE.url,
  jobTitle: 'Technical Product Manager',
  email: `mailto:${portfolioData.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', addressCountry: 'IN' },
  alumniOf: portfolioData.education.map((entry) => ({ '@type': 'CollegeOrUniversity', name: entry.university })),
  hasCredential: portfolioData.certifications.map((cert) => ({
    '@type': 'EducationalOccupationalCredential',
    name: cert.title,
    credentialCategory: 'certification',
    ...(cert.issuer ? { recognizedBy: { '@type': 'Organization', name: cert.issuer } } : {}),
  })),
  knowsAbout: ['Product management', 'Artificial intelligence', 'Fintech', 'Healthcare analytics', 'Data science', 'Cloud engineering'],
  sameAs: [portfolioData.linkedin, portfolioData.github, portfolioData.studioUrl],
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: 'en-IN',
  author: { '@id': PERSON_ID },
};

const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: absolute(path) })),
});

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

const homeMeta = () => ({
  path: '/',
  title: 'Chaitanya Khurana | Technical Product Manager & AI Builder',
  description:
    'Chaitanya Khurana designs, builds and ships AI products: voice agents, fintech models, data platforms and the apps around them. Explore selected projects, certifications and published research.',
  image: DEFAULT_IMAGE,
  type: 'profile',
  jsonLd: graph(website, person, {
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profile`,
    url: `${SITE_URL}/`,
    name: 'Chaitanya Khurana | Technical Product Manager & AI Builder',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  }),
  snapshot: {
    heading: 'Chaitanya Khurana — Idea to launch. Every layer.',
    paragraphs: [
      'Technical Product Manager. I design, build and ship AI products — voice agents, fintech models, data platforms and the apps around them.',
      `Based in ${portfolioData.location}. Contact: ${portfolioData.email}.`,
    ],
    links: projects.map((project) => [`${shortName(project)}: ${project.outcome}`, `/work/${project.id}`]),
  },
});

const contactMeta = () => ({
  path: '/contact',
  title: 'Contact Chaitanya Khurana | Product roles, AI builds and consulting',
  description:
    'Write to Chaitanya Khurana about a product role, an AI product or a business website. Based in Jaipur, India, working with teams in any time zone. Replies personally.',
  image: DEFAULT_IMAGE,
  type: 'website',
  jsonLd: graph(website, person, {
    '@type': 'ContactPage',
    url: absolute('/contact'),
    name: 'Contact Chaitanya Khurana',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
  }),
  snapshot: {
    heading: 'Let’s build what’s next.',
    paragraphs: [
      'A role, an AI product, or a website for your business. Tell me what you’re working on and I’ll reply personally.',
      `Email ${portfolioData.email}. Based in Jaipur, India (IST, UTC+5:30).`,
    ],
    links: [['All projects', '/#projects'], ['Experiments', '/experiments']],
  },
});

const experimentsMeta = () => ({
  path: '/experiments',
  title: 'Experiments & Open-Source Lab | Chaitanya Khurana',
  description:
    'Public repositories by Chaitanya Khurana, loaded live from GitHub: AI and ML experiments, data projects, fintech models and web apps you can search and filter.',
  image: DEFAULT_IMAGE,
  type: 'website',
  jsonLd: graph(website, person, {
    '@type': 'CollectionPage',
    url: absolute('/experiments'),
    name: 'Experiments & Open-Source Lab',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
  }),
  snapshot: {
    heading: 'Experiments and the open-source lab',
    paragraphs: ['Public repositories by Chaitanya Khurana, loaded live from GitHub.'],
    links: [['GitHub profile', portfolioData.github], ['All projects', '/#projects']],
  },
});

const projectImage = (project) => {
  const src = projectMeta[project.id]?.image ?? galleries[project.id]?.[0]?.src;
  return src ? { url: `${SITE_URL}${src}`, alt: `${shortName(project)} screen` } : DEFAULT_IMAGE;
};

const projectMetaFor = (project) => {
  const path = `/work/${project.id}`;
  const name = shortName(project);
  const image = projectImage(project);
  const work = {
    '@type': project.repoUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${absolute(path)}#work`,
    name: project.title,
    headline: project.outcome,
    description: project.impact,
    url: absolute(path),
    image: image.url,
    author: { '@id': PERSON_ID },
    keywords: [...(project.techStack ?? []), ...(project.hardSkills ?? [])].join(', '),
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
  return {
    path,
    title: `${name} — ${project.outcome} | Chaitanya Khurana`,
    description: project.impact,
    image,
    type: 'article',
    jsonLd: graph(person, work, breadcrumbs([['Home', '/'], ['Projects', '/#projects'], [name, path]])),
    snapshot: {
      heading: project.title,
      paragraphs: [project.outcome, project.impact, `The problem: ${project.problem}`, `The approach: ${project.approach}`],
      list: project.highlights,
      links: [
        ...(project.liveUrl ? [['Open the live product', project.liveUrl]] : []),
        ['All projects', '/#projects'],
      ],
    },
  };
};

/** Routes that exist as real pages, for prerendering and the sitemap. */
export const ROUTES = ['/', '/contact', '/experiments', ...projects.map((project) => `/work/${project.id}`)];

/** Head and snapshot data for a pathname. Unknown paths get the home page's data. */
export const getRouteMeta = (pathname) => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === '/contact') return contactMeta();
  if (path === '/experiments') return experimentsMeta();
  const workId = path.startsWith('/work/') ? path.slice('/work/'.length) : null;
  const project = workId ? projects.find((entry) => entry.id === workId) : null;
  if (project) return projectMetaFor(project);
  // Anything else is not a real page (the app shows a not-found screen): keep it out of search.
  if (path === '/') return homeMeta();
  return {
    ...homeMeta(),
    path,
    title: 'Page not found | Chaitanya Khurana',
    noindex: true,
    jsonLd: graph(website),
    snapshot: { heading: 'That page isn’t here.', paragraphs: ['The address may be old or mistyped.'], links: [['Home', '/'], ['All projects', '/#projects']] },
  };
};

export const canonicalFor = (meta) => absolute(meta.path);
