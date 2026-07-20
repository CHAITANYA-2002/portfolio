import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';

const SITE = 'https://ckpr.netlify.app';
// Raster, not SVG — X and LinkedIn silently drop SVG og:image.
// Regenerate with `npm run og` when the headline copy changes.
const OG_IMAGE = `${SITE}/og.png`;

const PAGES = {
  '/': {
    title: 'Chaitanya Khurana — Technical Product Manager & AI Builder',
    description:
      'Technical Product Manager and builder. Fintech decisioning, RAG systems, healthcare BI and edge AI — shipped with measurable outcomes.',
  },
  '/work': {
    title: 'Case Studies — Chaitanya Khurana',
    description:
      'Eleven engineering case studies across fintech, LLM orchestration, healthcare operations and edge AI. Problem, approach, and what actually shipped.',
  },
  '/contact': {
    title: 'Contact — Chaitanya Khurana',
    description:
      'Get in touch about product engagements, AI build partnerships, or consulting across product, data and automation.',
  },
  '/experiments': {
    title: 'Lab — Chaitanya Khurana',
    description:
      'Live GitHub repositories, prototypes and technical experiments from Chaitanya Khurana.',
  },
};

const PERSON = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: portfolioData.name,
  email: portfolioData.email,
  telephone: portfolioData.phone,
  jobTitle: 'Technical Product Manager',
  url: SITE,
  address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressCountry: 'IN' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: portfolioData.education[0].university,
  },
  sameAs: [
    'https://linkedin.com/in/chaitanya-khurana',
    'https://github.com/CHAITANYA-2002',
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Retrieval-Augmented Generation',
    'FinTech',
    'Business Intelligence',
    'Product Management',
    'Cloud Architecture',
  ],
};

export default function SEO() {
  const { pathname } = useLocation();

  // SEO renders above <Routes>, so useParams() is empty here — read the id off
  // the path instead.
  const id = pathname.startsWith('/work/') ? pathname.slice('/work/'.length) : null;
  const project = id ? portfolioData.projects.find((p) => p.id === id) : null;

  // Anything that isn't a known page or a real project id renders the 404 —
  // those must not be indexed, and must not self-canonicalise.
  const isKnown = Boolean(project) || pathname in PAGES;

  const meta = project
    ? {
        title: `${project.title} — Case Study | Chaitanya Khurana`,
        description: project.impact,
      }
    : PAGES[pathname] ?? {
        title: 'Page not found — Chaitanya Khurana',
        description: 'That page does not exist.',
      };

  const canonical = `${SITE}${isKnown && pathname !== '/' ? pathname : '/'}`;

  const graph = [PERSON];

  if (project) {
    graph.push({
      '@type': 'CreativeWork',
      name: project.title,
      headline: project.title,
      description: project.impact,
      url: canonical,
      author: { '@id': `${SITE}/#person` },
      keywords: [...project.techStack, ...project.hardSkills].join(', '),
    });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Case studies', item: `${SITE}/work` },
        { '@type': 'ListItem', position: 3, name: project.title, item: canonical },
      ],
    });
  } else if (pathname === '/') {
    graph.push({
      '@type': 'WebSite',
      url: SITE,
      name: `${portfolioData.name} — Portfolio`,
      publisher: { '@id': `${SITE}/#person` },
    });
  }

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en" />
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="author" content={portfolioData.name} />
      <meta
        name="robots"
        content={isKnown ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow'}
      />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content={project ? 'article' : 'website'} />
      <meta property="og:site_name" content={`${portfolioData.name} — Portfolio`} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${portfolioData.name} — ${portfolioData.role}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      <script type="application/ld+json">
        {JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}
      </script>
    </Helmet>
  );
}
