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
    headline: 'Stripe data turned into MRR, churn and at-risk accounts.',
    image: '/shots/stripe-crm-dashboard.jpg',
    urlLabel: 'helix · revenue dashboard',
  },
];

export const projectFilters = ['All', 'AI', 'Fintech', 'Healthcare', 'Data', 'Web'];

// Per-project framing for the explorer: which filters it belongs to, its accent,
// and a live screenshot where one exists.
export const projectMeta = {
  packgrid: { tags: ['Web'], accent: '#30d158', image: '/shots/packgrid.jpg', urlLabel: 'packgrid-demo.vercel.app' },
  'aria-frontdesk': { tags: ['AI', 'Healthcare'], accent: '#bf5af2', image: '/shots/aria-frontdesk.jpg', urlLabel: 'aria-frontdesk.vercel.app' },
  'hum-ai-interior': { tags: ['AI', 'Web'], accent: '#ff9f0a', image: '/shots/hum-ai-interior.jpg', urlLabel: 'bedroom-ai.vercel.app' },
  'stripe-crm-dashboard': { tags: ['Data', 'Web'], accent: '#5e5ce6', image: '/shots/stripe-crm-dashboard.jpg', urlLabel: 'helix · revenue dashboard' },
  'llm-email-agent': { tags: ['AI'], accent: '#ff6482', image: '/shots/llm-email-agent.jpg', urlLabel: 'northwind · lifecycle email agent' },
  'rag-knowledge-base': { tags: ['AI', 'Data'], accent: '#64d2ff' },
  'loan-app': { tags: ['Fintech', 'AI', 'Data'], accent: '#30d158', image: '/shots/loan-app.jpg', urlLabel: 'creditlens · loan decisioning' },
  'raspberry-pi-chatbot': { tags: ['AI'], accent: '#ff453a' },
  'healthcare-bi-admin': { tags: ['Healthcare', 'Data'], accent: '#00c7be', image: '/shots/healthcare-bi-admin.jpg', urlLabel: 'vitalview · enterprise' },
  'healthcare-website': { tags: ['Healthcare', 'Web'], accent: '#66d4cf' },
  'mani-doro-jewellery': { tags: ['Web'], accent: '#d6a77a', image: '/shots/mani-doro-jewellery.jpg', urlLabel: 'manidoroofficial.com' },
  'finsight-360': { tags: ['Fintech', 'Data'], accent: '#ffd60a', image: '/shots/finsight-360.jpg', urlLabel: 'finsight 360 · financial os' },
  slopewatch: { tags: ['AI', 'Data'], accent: '#ff9f0a', image: '/shots/slopewatch.jpg', urlLabel: 'slopewatch · field notes' },
  'aml-sentinel': { tags: ['Fintech', 'AI', 'Data'], accent: '#ffd60a', image: '/shots/aml-sentinel.jpg', urlLabel: 'aml sentinel · power bi report' },
  'ipo-predictor': { tags: ['Fintech', 'AI', 'Data'], accent: '#30d158', image: '/shots/ipo-predictor.jpg', urlLabel: 'primary desk · ipo research' },
  'superfox-roam': { tags: ['AI', 'Web'], accent: '#5e5ce6', image: '/shots/superfox-roam.jpg', urlLabel: 'superfox roam · travel' },
  interviewly: { tags: ['AI', 'Web'], accent: '#bf5af2', image: '/shots/interviewly.jpg', urlLabel: 'interviewly · ai interviewer' },
  'alsisar-haveli': { tags: ['Web'], accent: '#d6a77a', image: '/shots/alsisar-haveli.jpg', urlLabel: 'alsisar-haveli-demo.vercel.app' },
  'flowops-sdr': { tags: ['AI'], accent: '#30d158', image: '/shots/flowops-approvals.jpg', urlLabel: 'flowops · ai sales agent' },
  briefcase: { tags: ['AI'], accent: '#64d2ff', image: '/shots/briefcase.jpg', urlLabel: 'briefcase · runs on 127.0.0.1' },
  abharsh: { tags: ['Healthcare', 'Web'], accent: '#30d158', image: '/shots/abharsh.jpg', urlLabel: 'abharsh.com' },
};

export const capabilities = [
  {
    title: 'AI agents & LLMs',
    proof: 'Agents with guardrails, human approval and source-grounded RAG.',
    tags: ['LLM APIs', 'RAG', 'LangChain', 'Guardrails'],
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
    proof: 'Credit scoring with a four-stage funnel and fairness reports. Sharpe, beta and VaR from price history.',
    tags: ['scikit-learn', 'Flask'],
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
    proof: 'Azure at Microsoft, where CI/CD tuning cut deploy time 15%.',
    tags: ['Azure', 'AWS', 'Docker'],
    accent: '#5ac8fa',
  },
  {
    title: 'Edge AI & hardware',
    proof: 'An offline LLM on a Raspberry Pi 5, and a published design for AI smart glasses.',
    tags: ['Ollama', 'OpenCV'],
    accent: '#ff9f0a',
    wide: true,
  },
  {
    title: 'Quality & release',
    proof: '95% pre-launch defect resolution and zero post-deployment issues on Salesforce CRM releases.',
    tags: ['Selenium', 'Jira'],
    accent: '#64d2ff',
    wide: true,
  },
];

export const industries = [
  'Healthcare',
  'Fintech',
  'SaaS',
  'Clinics',
  'Travel',
  'Hospitality',
  'Hiring',
  'B2B sales',
  'Retail & luxury',
  'Interiors',
  'Climate risk',
  'Capital markets',
  'Enterprise CRM',
  'Legal',
  'Diagnostics',
];

export const credibility = [
  { name: 'Microsoft', vendor: 'microsoft', note: 'Azure Developer Intern · 2 certifications' },
  { name: 'Amazon Web Services', vendor: 'aws', note: 'AWS certification' },
  { name: 'Databricks', vendor: 'databricks', note: '2 certifications' },
  { name: 'Oracle', vendor: 'oracle', note: '2 OCI certifications' },
  { name: 'IEEE', vendor: 'ieee', note: 'Peer-reviewed conference paper' },
  { name: 'Celebal Technologies', vendor: 'celebal', note: 'Cloud SDE Intern' },
  { name: 'Cyntexa', vendor: 'cyntexa', note: 'Salesforce QA Intern' },
];
