// Curated notes for public GitHub repos, keyed by lower-case repo name.
// Blurbs come from each repo's own README; GitHub's description is used when present.

export const labCategories = ['All', 'AI & ML', 'Data', 'Fintech', 'Web & apps', 'Practice'];

export const labNotes = {
  'credit-decision-engine': {
    category: 'Fintech',
    blurb: 'CreditLens: a gradient-boosted credit-risk model inside a four-stage eligibility funnel, with real-time scoring, audit logs and fairness reports.',
    caseStudy: true,
  },
  finsight360: {
    category: 'Fintech',
    blurb: 'FinSight 360: expenses, invoices, loans, investments and savings on one domain event graph, with an AI layer that explains why every number moved.',
    caseStudy: true,
  },
  'client-work': {
    category: 'Web & apps',
    blurb: 'Client-facing demos that run on sample data: the Helix revenue dashboard, AI lifecycle email agents and the VitalView enterprise platform.',
    caseStudy: true,
  },
  jwellery: {
    category: 'Web & apps',
    blurb: 'Mani D’Oro: a luxury gold-jewellery storefront with an “Obsidian & Gold” editorial look, cart and reservations.',
    caseStudy: true,
  },
  'bcg-churn-prediction': {
    category: 'Data',
    blurb: 'PowerCo churn, a BCG data science case: 14,606 customers and 193,002 price records. Does raising prices make customers leave, and can we predict who will?',
  },
  'data-quality-detection': {
    category: 'Data',
    blurb: 'A two-tier system for defective records in tabular data: a schema contract for the defects you can name, and a learned detector for the ones you can’t.',
  },
  imarticus: {
    category: 'Data',
    blurb: 'Data-analytics capstones: Slopewatch landslide early warning, AML Sentinel money-laundering triage, and an F1 SQL case study with a live Streamlit dashboard.',
    caseStudy: true,
  },
  'nlp-projects': {
    category: 'AI & ML',
    blurb: 'Hierarchical contextualized NER: a four-level neural architecture over characters, words, sentences and whole documents.',
  },
  'machine-learning-projects': {
    category: 'AI & ML',
    blurb: 'Fifteen ML projects from 2022 to 2026: classical algorithms from scratch, computer vision, NLP, time-series forecasting and medical models.',
  },
  'movie-recommender-system': {
    category: 'AI & ML',
    blurb: 'A content-based movie recommender on the TMDB dataset, using cosine similarity.',
  },
  'city-explorer': {
    category: 'Web & apps',
    blurb: 'A mobile-first, map-based city discovery app: React, TypeScript, Leaflet and a lightweight Express back end.',
  },
  mern: {
    category: 'Web & apps',
    blurb: 'Three independent MERN and React applications, each with its own install and run steps.',
  },
  cubic: {
    category: 'Web & apps',
    blurb: 'The CubicTech studio website: React and TypeScript on Cloudflare Pages, with a Hono API and D1 database.',
    homepage: 'https://cubictech.chaitanyakhurana.com',
  },
  portfolio: {
    category: 'Web & apps',
    blurb: 'This site. React, Vite and Framer Motion, served from Cloudflare Workers.',
    homepage: 'https://chaitanyakhurana.com',
  },
  future_ready_talent: {
    category: 'Web & apps',
    blurb: 'A static site deployed on Azure Static Web Apps.',
  },
  'nabz-keepalive': { category: 'Practice' },
  'leetcode-solutions': {
    category: 'Practice',
    blurb: 'LeetCode solutions in C++, synced automatically with LeetHub as each problem is solved.',
  },
  'chaitanya-2002': { category: 'Practice', blurb: 'The README behind my GitHub profile.' },
  '93_python_data_analytics_projects': { category: 'Data' },
};

// GitHub Linguist colours for the languages that appear on the profile.
export const languageColors = {
  'Jupyter Notebook': '#DA5B0B',
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  'C++': '#F34B7D',
  CSS: '#663399',
  HTML: '#E34C26',
};

export const fallbackLanguageColor = '#8E8E93';
