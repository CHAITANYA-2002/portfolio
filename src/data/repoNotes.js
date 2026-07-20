/**
 * Authored context for specific repositories, keyed by a substring of the repo
 * name. Repos without an entry simply show their real GitHub description —
 * the previous build filled the gap with generated filler prose, which read as
 * padding rather than signal.
 */
export const repoNotes = {
  portfolio: {
    architecture: 'React · SPA · Framer Motion · Tailwind',
    rationale:
      'Solving the paradox of a technical identity — maintaining engineering density while delivering a clean product narrative. Doubles as a live demonstration of frontend orchestration.',
    capabilities: ['Dynamic routing', 'Design-system CSS', 'Live GitHub sync'],
  },
  flask: {
    architecture: 'Python · REST · WSGI',
    rationale:
      'Deconstructing the friction between rapid backend development and architectural scalability — how modular patterns simplify shipping robust microservices.',
    capabilities: ['Scalable endpoints', 'Middleware logic', 'Stateless architecture'],
  },
  chatbot: {
    architecture: 'RAG · LLM · LangChain · Vector DB',
    rationale:
      'Pushing on LLM grounding: minimising hallucination by bridging unstructured data with structured retrieval pipelines.',
    capabilities: ['Semantic retrieval', 'Context-aware prompting', 'Vector DB integration'],
  },
  nlp: {
    architecture: 'BERT · PyTorch · Transformers',
    rationale:
      'A deep dive into NLP pipelines — BERT architectures, subword tokenization, and semantic alignment for high-fidelity sequence labeling.',
    capabilities: ['Feature extraction', 'Subword alignment', 'Deep learning pipeline'],
  },
  mern: {
    architecture: 'MongoDB · Express · React · Node',
    rationale:
      'Orchestrating full-stack architectures — scalable service design, state synchronization, and robust API contracts.',
    capabilities: ['Full-stack integration', 'RESTful middleware', 'State orchestration'],
  },
  'city-trail': {
    architecture: 'TypeScript · Leaflet · GeoJSON',
    rationale:
      'Geographic data systems and pathfinding — performant spatial visualisation and interactive trail mapping.',
    capabilities: ['Spatial rendering', 'Pathfinding', 'Geospatial UI'],
  },
  'machine-learning': {
    architecture: 'scikit-learn · Pandas · Matplotlib',
    rationale:
      'A laboratory of core ML algorithms, from statistical regression to deep ensembles, focused on validation and benchmarking.',
    capabilities: ['Algorithmic prototyping', 'Performance analytics', 'Statistical modeling'],
  },
  bad_data: {
    architecture: 'EDA · Pandas · Seaborn',
    rationale:
      'Engineering robustness for messy datasets — outlier detection, imputation, and high-integrity EDA pipelines.',
    capabilities: ['Anomaly detection', 'Cleaning pipeline', 'Exploratory visualisation'],
  },
  'leetcode-problems': {
    architecture: 'C++ · DSA · Optimisation',
    rationale:
      'Performance-first algorithmic implementations focused on time-complexity minimisation and clean patterns.',
    capabilities: ['Algorithm optimisation', 'Data structures', 'Competitive engineering'],
  },
};

export function noteFor(repoName) {
  const key = repoName.toLowerCase();
  return repoNotes[key] ?? Object.entries(repoNotes).find(([k]) => key.includes(k))?.[1] ?? null;
}
