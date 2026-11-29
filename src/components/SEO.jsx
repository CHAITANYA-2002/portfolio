import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';

const pageMeta = {
  '/': {
    title: 'Chaitanya Khurana | Technical Product Manager & AI Builder',
    description: 'Chaitanya Khurana designs, builds and ships AI products: voice agents, fintech models, data platforms and the apps around them. 11 projects, 7 certifications, one published patent.',
  },
  '/contact': {
    title: 'Contact — Chaitanya Khurana',
    description: 'Get in touch with Chaitanya Khurana for PM engagements, AI product partnerships, or consulting.',
  },
  '/experiments': {
    title: 'Experiments & Technical Lab — Chaitanya Khurana',
    description: 'A real-time showcase of GitHub repositories, technical experiments, and continuous learning by Chaitanya Khurana.',
  },
};

const SEO = () => {
  const location = useLocation();
  const meta = pageMeta[location.pathname] || pageMeta['/'];
  const baseUrl = 'https://chaitanyakhurana.com';
  const canonicalUrl = `${baseUrl}${location.pathname === '/' ? '' : location.pathname}`;
  const keywords = [
    'Chaitanya Khurana',
    'Technical Product Manager',
    'AI Product Manager',
    'FinTech Product Manager',
    'RAG AI Developer',
    'Healthcare BI Dashboard',
    'Product Portfolio',
    'Data Scientist',
    'React Portfolio',
  ].join(', ');
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolioData.name,
    email: portfolioData.email,
    telephone: portfolioData.phone,
    address: portfolioData.location,
    jobTitle: 'Technical Product Manager',
    description: meta.description,
    url: baseUrl,
    sameAs: [
      'https://linkedin.com/in/chaitanya-khurana',
      'https://github.com/CHAITANYA-2002',
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'FinTech',
      'Healthcare Business Intelligence',
      'Product Management',
      'Data Science',
      'Cloud Engineering',
    ],
    hasPart: portfolioData.projects.map((project) => ({
      '@type': 'CreativeWork',
      name: project.title,
      description: project.impact,
      keywords: [...(project.techStack || []), ...(project.hardSkills || [])].join(', '),
    })),
  };

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={portfolioData.name} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Chaitanya Khurana Portfolio" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={`${baseUrl}/og-card.jpg`} />
      <meta property="og:image:alt" content="Chaitanya Khurana portfolio: Idea to launch. Every layer." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={`${baseUrl}/og-card.jpg`} />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
