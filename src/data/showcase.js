// Presentation layer for the home page. Facts come from portfolio.js;
// this file only decides order, imagery and framing.

export const featuredWork = [
  {
    id: 'aria-frontdesk',
    eyebrow: 'Healthcare · Voice & chat AI',
    headline: 'A front desk that books, calls and runs the clinic.',
    image: '/shots/aria-frontdesk.jpg',
    urlLabel: 'aria-frontdesk.vercel.app',
  },
  {
    id: 'hum-ai-interior',
    eyebrow: 'Generative AI · Retail',
    headline: 'One photo in. A redesigned room you can actually buy.',
    image: '/shots/hum-ai-interior.jpg',
    urlLabel: 'bedroom-ai.vercel.app',
  },
  {
    id: 'stripe-crm-dashboard',
    eyebrow: 'SaaS · Revenue intelligence',
    headline: 'Stripe data turned into the team’s daily source of truth.',
    image: '/shots/stripe-crm-dashboard.jpg',
    urlLabel: 'helix · revenue dashboard',
  },
  {
    id: 'healthcare-bi-admin',
    eyebrow: 'Healthcare · Data platform',
    headline: 'Ops, finance and clinical data in one view.',
    image: '/shots/healthcare-bi-admin.jpg',
    urlLabel: 'vitalview · enterprise',
  },
  {
    id: 'mani-doro-jewellery',
    eyebrow: 'Luxury · E-commerce',
    headline: 'A gold jewellery store that feels like a boutique.',
    image: '/shots/mani-doro-jewellery.jpg',
    urlLabel: 'mdoro.netlify.app',
  },
];

export const moreWorkIds = [
  'llm-email-agent',
  'rag-knowledge-base',
  'loan-app',
  'finsight-360',
  'raspberry-pi-chatbot',
  'healthcare-website',
];

export const capabilities = [
  {
    title: 'AI agents & LLMs',
    proof: 'Claude-powered agents with guardrails, human approval and RAG that lifted search accuracy 40%.',
    tags: ['Claude API', 'RAG', 'LangChain', 'Guardrails'],
    accent: '#bf5af2',
    wide: true,
  },
  {
    title: 'Voice, in three languages',
    proof: 'Booking agents that talk and call in English, Hindi and Hinglish.',
    tags: ['Twilio Voice', 'Web Speech'],
    accent: '#ff6482',
  },
  {
    title: 'Fintech & risk ML',
    proof: 'Credit scoring that cut loan defaults 20%. Sharpe, beta and VaR from live market data.',
    tags: ['scikit-learn', 'TensorFlow'],
    accent: '#30d158',
  },
  {
    title: 'Data & BI',
    proof: 'Role-scoped dashboards, ETL pipelines and KPIs leadership reads every week.',
    tags: ['Power BI', 'SQL', 'Python'],
    accent: '#ffd60a',
  },
  {
    title: 'Full-stack product',
    proof: 'From the PRD to a live URL: front end, API, database, deploy.',
    tags: ['React', 'Next.js', 'FastAPI', 'Postgres'],
    accent: '#2997ff',
    wide: true,
  },
  {
    title: 'Cloud & DevOps',
    proof: 'Azure at Microsoft, CI/CD redesign that cut deploy time 15%.',
    tags: ['Azure', 'AWS', 'Docker'],
    accent: '#5ac8fa',
  },
  {
    title: 'Edge AI & hardware',
    proof: 'An offline LLM on a Raspberry Pi 5, and a patented AI wearable.',
    tags: ['Ollama', 'OpenCV'],
    accent: '#ff9f0a',
    wide: true,
  },
  {
    title: 'Quality & release',
    proof: '95% of issues caught before launch across 8+ CRM releases.',
    tags: ['Selenium', 'Jira'],
    accent: '#64d2ff',
    wide: true,
  },
];

export const industries = ['Healthcare', 'Fintech', 'SaaS', 'Clinics', 'Retail & luxury', 'Interiors', 'Enterprise CRM'];

export const credibilityNames = [
  'Microsoft',
  'Amazon Web Services',
  'Databricks',
  'Oracle',
  'IEEE',
  'Celebal Technologies',
  'Cyntexa',
];
