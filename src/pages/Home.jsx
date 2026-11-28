import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import StudioSection from '../components/StudioSection';

const ThreeHeroScene = lazy(() => import('../components/ThreeHeroScene'));

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SectionHeader = ({ kicker, title, copy, align = 'left' }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-80px' }}
    className={`mb-14 ${align === 'center' ? 'text-center mx-auto flex flex-col items-center' : ''}`}
  >
    <motion.p variants={fadeUp} className="section-kicker mb-5">{kicker}</motion.p>
    <motion.h2 variants={fadeUp} custom={0.08} className="editorial-heading max-w-4xl">
      {title}
    </motion.h2>
    {copy && (
      <motion.p variants={fadeUp} custom={0.16} className="mt-6 max-w-2xl text-base md:text-lg text-stone-400 leading-relaxed">
        {copy}
      </motion.p>
    )}
  </motion.div>
);

const metricNotes = {
  "AI Products Shipped": "End-to-end AI products delivered from scope to deployment, not just prototypes.",
  "Reduction in Loan Defaults": "Credit scoring work translated into a measurable risk outcome.",
  "Pre-launch Bug Resolution": "Release quality work focused on catching issues before users did.",
  "Experience": "Hands-on work across AI, data, QA, cloud, and product delivery.",
};

const tagTone = (tag) => {
  const value = tag.toLowerCase();
  
  // STACK (Tools / Languages / Frameworks) -> Sapphire
  if (value.includes('python') || value.includes('tensorflow') || value.includes('flask') || value.includes('sql') || 
      value.includes('react') || value.includes('javascript') || value.includes('vite') || value.includes('typescript') ||
      value.includes('node') || value.includes('express') || value.includes('mongo') || value.includes('mern') ||
      value.includes('azure') || value.includes('docker') || value.includes('github actions') || value.includes('devops') ||
      value.includes('c++') || value.includes('cpp') || value.includes('jupyter') || value.includes('notebook') ||
      value.includes('html') || value.includes('css') || value.includes('selenium') || value.includes('jira') ||
      value.includes('langchain') || value.includes('opencv') || value.includes('embedded c')) 
    return 'tone-sapphire';
    
  // CORE (Hard Skills / Techniques / Hard Skills / Methodologies) -> Emerald
  if (value.includes('modeling') || value.includes('risk') || value.includes('data engineering') || value.includes('dashboarding') ||
      value.includes('rag') || value.includes('prompt') || value.includes('statistical') || value.includes('analytics') || 
      value.includes('eda') || value.includes('optimization') || value.includes('testing') || value.includes('qa') ||
      value.includes('benchmarking') || value.includes('watermarking') || value.includes('steganography') || 
      value.includes('retinal') || value.includes('biomedical'))
    return 'tone-emerald';
    
  // LEAD (Product / Strategy / Soft Skills / Vision) -> Violet
  if (value.includes('strategy') || value.includes('vision') || value.includes('product') || value.includes('fintech') ||
      value.includes('ux') || value.includes('mapping') || value.includes('monetization') || value.includes('pricing') ||
      value.includes('requirement') || value.includes('stakeholder') || value.includes('management') || value.includes('leadership') ||
      value.includes('innovation') || value.includes('academic') || value.includes('research') || value.includes('collaboration') ||
      value.includes('communication') || value.includes('presentation') || value.includes('storytelling') || value.includes('roadmapping'))
    return 'tone-violet';

  return 'tone-ivory';
};

const skillNotes = {
  "Product & Business Strategy": "The executive bridge—merging market-shifting strategy with PRD governance, stakeholder buy-in, and MECE-based problem solving.",
  "AI & Data Engineering": "Building production AI systems at scale—from Vector DB orchestration to prompt optimization and full-lifecycle MLOps deployment.",
  "Data & Business Intelligence": "Hard data as a product lens—using deep SQL, cohort analysis, and BI dashboards to drive every strategic decision.",
  "Cloud & System Architecture": "The high-level foundation—focused on microservices scalability, RESTful API design, and robust infrastructure-as-code.",
};

const ProjectWorkbench = ({ activeProjectIndex, setActiveProjectIndex }) => {
  const activeProject = portfolioData.projects[activeProjectIndex];

  return (
    <div className="project-workbench">
      <div className="project-workbench-header">
        <div>
          <p className="section-kicker mb-5">Project matrix</p>
          <h3 className="project-workbench-title">
            Built like a decision room, not a case-study gallery.
          </h3>
        </div>
        <p className="project-workbench-copy">
          Browse the systems on the left, then read the active build on the right in a cleaner operational view.
        </p>
      </div>

      <div className="project-workbench-grid">
        <div className="project-tab-rail" role="tablist" aria-label="Project selector">
          {portfolioData.projects.map((project, index) => {
            const isActive = activeProjectIndex === index;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`project-panel-${project.id}`}
                id={`project-tab-${project.id}`}
                onClick={() => setActiveProjectIndex(index)}
                className={`project-tab ${isActive ? 'is-active' : ''}`}
              >
                <span className="project-tab-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-tab-copy">
                  <strong>{project.title}</strong>
                  <small>{project.outcome}</small>
                </span>
                <span className="project-tab-domain">{project.hardSkills[0]}</span>
              </button>
            );
          })}
        </div>

        <div
          className="project-detail-shell"
          role="tabpanel"
          id={`project-panel-${activeProject.id}`}
          aria-labelledby={`project-tab-${activeProject.id}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="project-detail-panel"
            >
              {/* ── Intro ───────────────────────────────────────── */}
              <div className="project-detail-intro">
                <div className="project-detail-topline">
                  <p className="project-meta-label">Impact</p>
                  <span className="project-detail-outcome">{activeProject.outcome}</span>
                </div>
                <h4>{activeProject.title}</h4>
                <p className="project-detail-summary">{activeProject.problem}</p>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-[13px] font-semibold text-[#C7B27A] hover:text-white transition-colors"
                  >
                    View live <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>

              {/* ── Results metrics row ─────────────────────────── */}
              {activeProject.results && (
                <div className="project-results-row">
                  {activeProject.results.map((r, i) => (
                    <motion.div
                      key={r.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
                      className="project-result-stat"
                    >
                      <span className="project-result-value">{r.value}</span>
                      <span className="project-result-label">{r.label}</span>
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="project-detail-body">
                {/* ── What it is + Approach ───────────────────── */}
                <div className="project-detail-section">
                  <p className="project-meta-label">What it is</p>
                  <p className="project-copy">{activeProject.impact}</p>
                </div>
                <div className="project-detail-section">
                  <p className="project-meta-label">Approach</p>
                  <p className="project-copy">{activeProject.approach}</p>
                </div>

                {/* ── The Challenge ───────────────────────────── */}
                {activeProject.challenge && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.18, duration: 0.4 }}
                    className="project-challenge-block"
                  >
                    <p className="project-challenge-kicker">
                      <span className="project-challenge-icon" aria-hidden="true">◈</span>
                      The challenge
                    </p>
                    <p className="project-challenge-text">{activeProject.challenge}</p>
                  </motion.div>
                )}

                {/* ── Key Highlights ──────────────────────────── */}
                {activeProject.highlights && activeProject.highlights.length > 0 && (
                  <div className="project-detail-section">
                    <p className="project-meta-label">Key highlights</p>
                    <div className="project-highlights">
                      {activeProject.highlights.map((line, i) => (
                        <motion.div
                          key={line}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12 + i * 0.08, duration: 0.35, ease: 'easeOut' }}
                          className="project-highlight-line"
                        >
                          <span className="project-highlight-dot" aria-hidden="true" />
                          <span>{line}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── Stack ───────────────────────────────────── */}
                <div className="project-detail-section">
                  <p className="project-meta-label">Stack</p>
                  <div className="project-detail-stack">
                    <div className="project-stack-group">
                      <span className="project-stack-label">Build</span>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.techStack.map((item) => (
                          <span key={item} className={`tech-pill ${tagTone(item)}`}>{item}</span>
                        ))}
                      </div>
                    </div>
                    <div className="project-stack-group">
                      <span className="project-stack-label">Core</span>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.hardSkills.map((item) => (
                          <span key={item} className={`tech-pill ${tagTone(item)}`}>{item}</span>
                        ))}
                      </div>
                    </div>
                    <div className="project-stack-group">
                      <span className="project-stack-label">Lead</span>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.softSkills.map((item) => (
                          <span key={item} className={`tech-pill ${tagTone(item)}`}>{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "Jul 2024 – Present" -> { start, end, months, label, isCurrent } */
const parseSpan = (duration) => {
  const [rawStart, rawEnd] = String(duration).split(/[–—-]/).map((part) => part.trim());
  const toDate = (text) => {
    if (!text || /present|current|now/i.test(text)) return { date: new Date(), open: true };
    const [month, year] = text.split(/\s+/);
    const index = MONTHS.indexOf(String(month).slice(0, 3).toLowerCase());
    return { date: new Date(Number(year), index < 0 ? 0 : index, 1), open: false };
  };

  const start = toDate(rawStart);
  const end = toDate(rawEnd);
  const months = Math.max(
    1,
    (end.date.getFullYear() - start.date.getFullYear()) * 12 +
      (end.date.getMonth() - start.date.getMonth()) + 1
  );
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const label = years
    ? `${years} yr${years > 1 ? 's' : ''}${rest ? ` ${rest} mo${rest > 1 ? 's' : ''}` : ''}`
    : `${months} mo${months > 1 ? 's' : ''}`;

  return { months, label, isCurrent: end.open, year: start.date.getFullYear() };
};

/**
 * Pulls the strongest number out of the bullets so a collapsed card still says
 * something. Percentages win; otherwise the first plain count is used. The
 * label is the two words following it, which keeps it readable without any
 * hand-maintained copy.
 */
const STAT_VERB = /^(reduced|improved|increased|decreased|cut|grew|raised|lowered|boosted|accelerated|delivered|shipped|built)\s+/i;

const headlineStat = (bullets = []) => {
  const candidates = [];

  bullets.forEach((raw) => {
    const text = raw.replace(/\.$/, '');

    // "Reduced manual reporting time by 30%" — the phrase before "by" is the
    // outcome. Reading forward instead lands on prepositions ("by 30% through
    // intelligent automation" gives "through intelligent"), which is why the
    // first pass at this produced labels like "20% using a".
    const outcome = text.match(/^(.*?)\s+by\s+(\d+)%/i);
    if (outcome) {
      const label = outcome[1].replace(STAT_VERB, '').trim();
      if (label) {
        candidates.push({ value: `${outcome[2]}%`, label, weight: Number(outcome[2]) + 1000 });
        return;
      }
    }

    // "Achieved 95% pre-launch issue resolution" — number leads, so the noun
    // phrase after it is the outcome.
    const leading = text.match(/(\d+)%\s+(.+)/);
    if (leading) {
      candidates.push({
        value: `${leading[1]}%`,
        label: leading[2].split(/\s+/).slice(0, 3).join(' '),
        weight: Number(leading[1]) + 1000,
      });
      return;
    }

    // "Delivered 8+ feature releases" — a plain count, ranked below any
    // percentage so a headline figure always wins.
    const count = text.match(/(\d+\+?)\s+([A-Za-z][\w-]*(?:\s+[A-Za-z][\w-]*)?)/);
    if (count) {
      candidates.push({
        value: count[1],
        label: count[2],
        weight: parseInt(count[1], 10),
      });
    }
  });

  if (!candidates.length) return null;
  return candidates.sort((a, b) => b.weight - a.weight)[0];
};

const JourneyTheater = ({ activeIndex, setActiveIndex }) => {
  const roles = portfolioData.experience;
  const cardRefs = useRef([]);
  const railRef = useRef(null);
  const [railFill, setRailFill] = useState(0);

  const spans = useMemo(() => roles.map((role) => parseSpan(role.duration)), [roles]);
  const stats = useMemo(() => roles.map((role) => headlineStat(role.bullets)), [roles]);

  // The rail fills to the active node rather than to a fixed percentage, so the
  // line always terminates exactly on the dot the user is looking at.
  useEffect(() => {
    const rail = railRef.current;
    const node = cardRefs.current[activeIndex];
    if (!rail || !node) return;
    const railBox = rail.getBoundingClientRect();
    const nodeBox = node.getBoundingClientRect();
    if (!railBox.height) return;
    const centre = nodeBox.top + nodeBox.height / 2 - railBox.top;
    setRailFill(Math.min(100, Math.max(0, (centre / railBox.height) * 100)));
  }, [activeIndex, roles.length]);

  // Scrolling past a card promotes it, so the timeline reads as a progression
  // instead of waiting for a click.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number(visible.target.dataset.index);
        if (!Number.isNaN(index)) setActiveIndex(index);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0.1, 0.5, 1] }
    );
    cardRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [setActiveIndex, roles.length]);

  const onKeyDown = (event) => {
    const last = roles.length - 1;
    const moves = {
      ArrowDown: Math.min(last, activeIndex + 1),
      ArrowRight: Math.min(last, activeIndex + 1),
      ArrowUp: Math.max(0, activeIndex - 1),
      ArrowLeft: Math.max(0, activeIndex - 1),
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = moves[event.key];
    setActiveIndex(next);
    cardRefs.current[next]?.focus();
  };

  return (
    <div className="s-journey-theater">
      <div
        className="s-timeline"
        role="tablist"
        aria-label="Experience timeline"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
      >
        {/* The rail: a real spine the nodes sit on, not a decorative squiggle */}
        <div className="s-rail" ref={railRef} aria-hidden="true">
          <div className="s-rail-track" />
          <motion.div
            className="s-rail-fill"
            animate={{ height: `${railFill}%` }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {roles.map((exp, index) => {
          const isActive = activeIndex === index;
          const span = spans[index];
          const stat = stats[index];

          return (
            <button
              key={`${exp.company}-${exp.duration}`}
              type="button"
              role="tab"
              ref={(node) => { cardRefs.current[index] = node; }}
              data-index={index}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              className={`s-card ${index % 2 === 0 ? 'is-left' : 'is-right'} ${isActive ? 'is-active' : ''}`}
            >
              <span className="s-connector" aria-hidden="true" />

              <span className="timeline-node-wrap">
                <span className="timeline-node">
                  {span.isCurrent && <span className="node-ping" aria-hidden="true" />}
                </span>
                <span className="story-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="s-year">{span.year}</span>
              </span>

              <span className="zigzag-copy">
                <span className="s-meta-row">
                  <span className="section-kicker">{exp.duration}</span>
                  <span className="s-duration-chip">{span.label}</span>
                  {span.isCurrent && <span className="s-live-chip">Current</span>}
                </span>

                <span className="block text-xl md:text-2xl font-semibold text-white leading-tight mt-3">
                  {exp.company}
                </span>
                <span className="block mt-1.5 text-sm text-stone-400 font-medium">{exp.role}</span>
                <span className="block mt-3 text-sm text-stone-500 leading-relaxed">{exp.summary}</span>

                {/* Collapsed cards used to be empty space; this gives each one a
                    reason to exist before it is opened. */}
                {!isActive && stat && (
                  <span className="s-stat">
                    <span className="s-stat-value">{stat.value}</span>
                    <span className="s-stat-label">{stat.label}</span>
                  </span>
                )}

                {!isActive && (
                  <span className="s-expand-hint">
                    {exp.bullets.length} outcomes
                    <span className="s-expand-caret" aria-hidden="true">↓</span>
                  </span>
                )}

                <AnimatePresence initial={false} mode="sync">
                  {isActive && (
                    <motion.span
                      key="expanded"
                      initial={{ opacity: 0, height: 0, y: -6 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -6 }}
                      transition={{
                        height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.3, delay: 0.08 },
                        y: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                      }}
                      className="block overflow-hidden"
                    >
                      <span className="mt-5 grid gap-2.5">
                        {exp.bullets.map((bullet, bi) => (
                          <motion.span
                            key={bullet}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.12 + bi * 0.06, duration: 0.3, ease: 'easeOut' }}
                            className="timeline-detail-line"
                          >
                            {bullet}
                          </motion.span>
                        ))}
                      </span>

                      <div className="mt-6 space-y-5">
                        {[
                          ['STACK', exp.techStack, 0.25],
                          ['CORE', exp.hardSkills, 0.35],
                          ['LEAD', exp.softSkills, 0.45],
                        ].map(([label, items, delay]) => (
                          <motion.div
                            key={label}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay }}
                          >
                            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-2 flex items-center gap-2">
                              <span className="w-[1px] h-3 bg-stone-600/60" /> {label}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {items.map((item) => (
                                <span key={item} className={`tech-pill ${tagTone(item)}`}>{item}</span>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

/**
 * Counts from 0 to `value` once `run` turns true.
 *
 * Hand-rolled rather than pulled from react-countup: that package is CJS-only
 * and its default export did not survive this bundler's interop, throwing
 * React error #130 from inside the metric markup.
 */
const CountingNumber = ({ value, run, duration = 1500, delay = 0 }) => {
  const [shown, setShown] = useState(run ? 0 : value);

  useEffect(() => {
    if (!run) return undefined;
    let frame = 0;
    let start = 0;
    const step = (now) => {
      if (!start) start = now;
      const elapsed = now - start - delay;
      if (elapsed < 0) { frame = requestAnimationFrame(step); return; }
      const progress = Math.min(1, elapsed / duration);
      setShown(Math.round(easeOutCubic(progress) * value));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [run, value, duration, delay]);

  return <>{shown}</>;
};

const MetricsStrip = ({ activeMetric, setActiveMetric }) => {
  const metrics = portfolioData.metrics;
  const activeIndex = Math.max(0, metrics.findIndex((m) => m.label === activeMetric));
  const stripRef = useRef(null);
  const buttonRefs = useRef([]);
  const [engaged, setEngaged] = useState(false);

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // useInView owns the observer, so the count-up trigger needs no effect and no
  // setState-in-effect. `once` keeps the numbers from replaying on every pass.
  const inView = useInView(stripRef, { once: true, amount: 0.35 });
  const counted = inView || reduceMotion;

  // Cycles on its own so the strip reads as alive, and stops for good the
  // moment the visitor takes over.
  useEffect(() => {
    if (!counted || engaged || reduceMotion) return;
    const id = setInterval(() => {
      const next = metrics[(metrics.findIndex((m) => m.label === activeMetric) + 1) % metrics.length];
      setActiveMetric(next.label);
    }, 3400);
    return () => clearInterval(id);
  }, [counted, engaged, reduceMotion, activeMetric, metrics, setActiveMetric]);

  const select = (label) => {
    setEngaged(true);
    setActiveMetric(label);
  };

  const onKeyDown = (event) => {
    const last = metrics.length - 1;
    const moves = {
      ArrowRight: Math.min(last, activeIndex + 1),
      ArrowDown: Math.min(last, activeIndex + 1),
      ArrowLeft: Math.max(0, activeIndex - 1),
      ArrowUp: Math.max(0, activeIndex - 1),
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = moves[event.key];
    select(metrics[next].label);
    buttonRefs.current[next]?.focus();
  };

  return (
    <section className="px-6 py-12 border-y border-white/10 bg-white/[0.025]">
      <div
        ref={stripRef}
        className="max-w-[1200px] mx-auto grid lg:grid-cols-[1fr_320px] gap-8 items-center"
      >
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          role="tablist"
          aria-label="Headline results"
          onKeyDown={onKeyDown}
        >
          {metrics.map((metric, index) => {
            const isActive = metric.label === activeMetric;
            const isRatio = metric.suffix === '%';

            return (
              <button
                type="button"
                role="tab"
                key={metric.label}
                ref={(node) => { buttonRefs.current[index] = node; }}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(metric.label)}
                onMouseEnter={() => select(metric.label)}
                onFocus={() => select(metric.label)}
                className={`metric-button text-left ${isActive ? 'is-active' : ''}`}
              >
                <p className="metric-value">
                  <CountingNumber
                    value={metric.value}
                    run={counted && !reduceMotion}
                    delay={index * 90}
                  />
                  <span className="metric-suffix">{metric.suffix}</span>
                </p>

                <p className="metric-label">{metric.label}</p>

                {/* Only percentages get a fill — a bar under "6+" or "3y" would
                    imply a proportion that does not exist. */}
                {isRatio && (
                  <span className="metric-meter" aria-hidden="true">
                    <motion.span
                      className="metric-meter-fill"
                      initial={{ width: 0 }}
                      animate={{ width: counted ? `${metric.value}%` : 0 }}
                      transition={{ duration: 1.1, delay: 0.2 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                )}

                {isActive && (
                  <motion.span
                    layoutId="metric-underline"
                    className="metric-underline"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="metric-note-wrap">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeMetric}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="metric-note"
            >
              {metricNotes[activeMetric]}
            </motion.p>
          </AnimatePresence>

          <div className="metric-dots" aria-hidden="true">
            {metrics.map((metric) => (
              <span
                key={metric.label}
                className={`metric-dot ${metric.label === activeMetric ? 'is-active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillsConstellation = () => {
  const entries = Object.entries(portfolioData.skills);
  const [activeCategory, setActiveCategory] = useState(entries[0][0]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {entries.map(([category, skills], categoryIndex) => (
        <motion.button
          type="button"
          key={category}
          onClick={() => setActiveCategory(category)}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: categoryIndex * 0.08 }}
          whileHover={{ y: -8, scale: 1.018, rotateX: 2 }}
          className={`skill-constellation text-left ${activeCategory === category ? 'is-active' : ''}`}
          aria-pressed={activeCategory === category}
        >
          <div className="premium-card-glow" aria-hidden="true" />
          
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="skill-orbit skill-orbit-one" />
            <div className="skill-orbit skill-orbit-two" />
          </div>

          <div className="relative z-10 h-full flex flex-col">
            <div className="flex items-start justify-between">
              <span className="section-kicker">Constellation {String(categoryIndex + 1).padStart(2, '0')}</span>
            </div>
            
            <h3 className="mt-8 text-2xl md:text-3xl font-semibold text-white tracking-normal leading-tight flex items-center gap-3">
              <span className="w-[1.5px] h-8 bg-[#C7B27A]/40" /> {category}
            </h3>

            <AnimatePresence initial={false}>
              {activeCategory === category && (
                <motion.p
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="skill-expanded-copy"
                >
                  {skillNotes[category]}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-auto pt-10 flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  className={`skill-node ${tagTone(skill)}`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
};

/* ── Research / IP Showcase ───────────────────────────────── */
const TypeBadge = ({ type }) => {
  const map = {
    'Conference Paper': { color: '#A8C5FF', bg: 'rgba(82,113,164,0.18)', border: 'rgba(113,146,201,0.34)', icon: '◈' },
    'Design Patent':    { color: '#E8D39A', bg: 'rgba(199,178,122,0.16)', border: 'rgba(199,178,122,0.34)', icon: '◇' },
  };
  const s = map[type] || map['Conference Paper'];
  return (
    <span style={{ color: s.color, background: s.bg, border: `1px solid ${s.border}` }}
      className="research-type-badge">
      <span>{s.icon}</span>{type}
    </span>
  );
};

const ResearchShowcase = () => {
  const all = [
    ...portfolioData.publications.map(p => ({ ...p, label: 'Research Paper' })),
    ...portfolioData.patents.map(p  => ({ ...p, label: 'Design Patent'  })),
  ];

  return (
    <div className="research-showcase">
      {all.map((item, i) => (
        <motion.a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          initial="rest"
          whileInView="active"
          whileHover="active"
          viewport={{ once: false, amount: 0.6 }}
          transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="research-card"
          aria-label={`Open ${item.title}`}
        >
          {/* Glow orb */}
          <motion.div 
            className="premium-card-glow" 
            variants={{
              rest: { opacity: 0 },
              active: { opacity: 1 }
            }}
          />

          {/* Top bar */}
          <div className="research-card-topbar">
            <TypeBadge type={item.type} />
            <span className="research-year">{item.year}</span>
          </div>

          {/* Title */}
          <h3 className="research-title">{item.title}</h3>

          {/* Abstract / description */}
          <p className="research-abstract">{item.description}</p>

          {/* Metadata grid */}
          <dl className="research-meta">
            {item.publisher && (
              <>
                <dt>Published in</dt>
                <dd>{item.publisher}</dd>
              </>
            )}
            {item.venue && (
              <>
                <dt>Conference</dt>
                <dd>{item.venue}</dd>
              </>
            )}
            {item.doi && (
              <>
                <dt>DOI</dt>
                <dd className="research-doi">{item.doi}</dd>
              </>
            )}
            {item.authority && (
              <>
                <dt>Authority</dt>
                <dd>{item.authority}</dd>
              </>
            )}
            {item.id && (
              <>
                <dt>Application</dt>
                <dd>{item.id}</dd>
              </>
            )}
            {item.status && (
              <>
                <dt>Status</dt>
                <dd className="research-status">
                  <span className="research-status-dot" />
                  {item.status}
                </dd>
              </>
            )}
            <dt>Contribution</dt>
            <dd>{item.coAuthors}</dd>
          </dl>

          {/* Categorized Skills (Unified Model) */}
          <div className="space-y-5 pt-8 mt-5 border-t border-white/5">
            {/* Tech Stack */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-3 flex items-center gap-2">
                <span className="w-[1px] h-3 bg-stone-600/60" /> STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {item.techStack.map((v) => (
                  <span key={v} className={`tech-pill ${tagTone(v)}`}>{v}</span>
                ))}
              </div>
            </div>

            {/* Hard Skills */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-3 flex items-center gap-2">
                <span className="w-[1px] h-3 bg-stone-600/60" /> CORE
              </p>
              <div className="flex flex-wrap gap-2">
                {item.hardSkills.map((v) => (
                  <span key={v} className={`tech-pill ${tagTone(v)}`}>{v}</span>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-3 flex items-center gap-2">
                <span className="w-[1px] h-3 bg-stone-600/60" /> LEAD
              </p>
              <div className="flex flex-wrap gap-2">
                {item.softSkills.map((v) => (
                  <span key={v} className={`tech-pill ${tagTone(v)}`}>{v}</span>
                ))}
              </div>
            </div>
          </div>

          {/* CTA footer */}
          <div className="research-cta">
            <span>View {item.label}</span>
            <motion.span
              variants={{ active: { x: 5 } }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="research-arrow"
            >
              →
            </motion.span>
          </div>

          {/* Animated accent line on hover */}
          <motion.div
            className="research-card-line bg-[#C7B27A]"
            variants={{ 
              rest: { scaleX: 0, opacity: 0.2 },
              active: { scaleX: 1, opacity: 1 } 
            }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.a>
      ))}
    </div>
  );
};

const CredentialsShowcase = () => {
  const certifications = portfolioData.certifications || [];
  const education = portfolioData.education || [];

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e, cardId) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: cardId
    });
  };

  return (
    <div className="space-y-12">
      {education.map((edu) => (
        <div
          key={edu.degree}
          onMouseMove={(e) => handleMouseMove(e, edu.degree)}
          className="research-card cursor-default border-white/10 relative overflow-hidden group transition-all duration-500 hover:border-[#C7B27A]/40"
          initial="rest"
          whileInView="active"
          whileHover="active"
          viewport={{ once: false, amount: 0.4 }}
          style={{ 
            background: 'rgba(255, 255, 255, 0.08)',
            padding: '56px',
            boxShadow: '0 32px 80px rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)'
          }}
        >
          {/* Atmospheric Background Lighting */}
          <motion.div 
            variants={{
              rest: { opacity: 0.2 },
              active: { opacity: 0.6 }
            }}
            className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent" 
          />
          
          {/* Swiping Light Interaction */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            variants={{
              active: { x: ['-100%', '100%'] }
            }}
            transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)'
            }}
          />
          <motion.div 
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: mousePosition.id === edu.degree ? `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.06), transparent 40%)` : ''
            }}
          />

          <div className="grid lg:grid-cols-[0.4fr_0.6fr] gap-20 relative z-10 items-center">
            {/* Left Column: Academic Authority */}
            <div className="relative">
              <div className="flex flex-col gap-4 mb-10">
                <div className="flex items-center gap-3">
                  <span className="tech-pill tone-emerald w-fit text-[11px] px-5 py-2 font-bold uppercase tracking-widest border-emerald-500/40 bg-emerald-500/5">
                    {edu.university}
                  </span>
                  <div className="h-[1px] w-12 bg-emerald-500/30" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-emerald-500/60 font-bold group-hover:text-emerald-500 transition-colors duration-500">ACADEMIC_FOUNDATION // PEDIGREE</p>
              </div>

              <h3 className="hero-heading !text-5xl lg:!text-6xl !leading-[1.1] text-white mb-8 tracking-tight">
                {edu.degree}
              </h3>

              {(edu.gpa || edu.duration) && (
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  {edu.gpa && (
                    <span className="tech-pill tone-emerald w-fit text-[11px] px-4 py-2 font-bold uppercase tracking-widest border-emerald-500/40 bg-emerald-500/5">
                      GPA {edu.gpa}
                    </span>
                  )}
                  {edu.duration && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">{edu.duration}</span>
                  )}
                </div>
              )}

              <div className="flex items-center gap-6">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <p className="text-stone-300 text-sm leading-relaxed max-w-sm">
                    Strategic B.Tech core focused on **enterprise algorithms**, **cloud orchestration**, and **distributed system architecture**.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Coursework & Dissertation */}
            <div className="space-y-12 border-l border-white/5 pl-12">
              <div className="p-8 rounded-[2rem] bg-black/60 border border-emerald-500/10 backdrop-blur-2xl relative group-hover:border-[#C7B27A]/30 transition-colors duration-500">
                <div className="absolute top-4 right-6 flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/40" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 mb-5 flex items-center gap-2">
                  TECHNICAL_DISSERTATION / CAPSTONE
                </p>
                <p className="text-xl text-stone-100 font-medium leading-relaxed italic mb-6">
                  "{edu.dissertation}"
                </p>
                <div className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-widest text-emerald-500/60 font-mono">
                  <span className="px-3 py-1.5 bg-emerald-500/5 border border-emerald-500/10 rounded-lg">Logic: QR Orchestration</span>
                  <span className="px-3 py-1.5 bg-emerald-500/5 border border-emerald-500/10 rounded-lg">Stack: AI // Computer Vision</span>
                  <span className="px-3 py-1.5 bg-emerald-500/5 border border-emerald-500/10 rounded-lg">Scope: Real-time Retrieval</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-5 px-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 flex items-center gap-2">
                    <span className="w-[1px] h-3 bg-stone-600/60" /> Coursework Pipeline
                  </p>
                  <p className="text-[9px] font-mono text-emerald-500/60 uppercase">CORE_MODULES // SYNCED</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {edu.modules.map((mod) => (
                    <span key={mod} className={`tech-pill text-[11px] font-bold ${tagTone(mod)} px-4 py-2 border-white/10 hover:brightness-125 cursor-default transition-all duration-300`}>
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <motion.div
            className="research-card-line bg-[#C7B27A]"
            style={{ scaleX: 1, opacity: 0.2, height: '1px' }}
          />
        </div>
      ))}

      {/* ── Industry Certifications Grid ────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
        {certifications.map((cert) => {
          const brandThemes = {
            microsoft: { color: '#00A4EF', pill: 'tone-sapphire', glow: 'rgba(0, 164, 239, 0.1)' },
            databricks: { color: '#FF3621', pill: 'tone-amber', glow: 'rgba(255, 54, 33, 0.1)' },
            oracle: { color: '#F80000', pill: 'tone-red', glow: 'rgba(248, 0, 0, 0.1)' }
          };
          const theme = brandThemes[cert.vendor] || { color: '#C7B27A', pill: 'tone-gold', glow: 'rgba(199, 178, 122, 0.1)' };

          return (
            <motion.div
              key={cert.title}
              initial="rest"
              whileInView="active"
              whileHover="active"
              viewport={{ once: false, amount: 0.6 }}
              onMouseMove={(e) => handleMouseMove(e, cert.title)}
              className="research-card flex flex-col cursor-default group transition-all duration-500 hover:border-[#C7B27A]/40"
              style={{ 
                background: 'rgba(255, 255, 255, 0.08)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)'
              }}
            >
              {/* Swiping Brand Light / Cinematic Mobile Glow */}
              <motion.div 
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                variants={{
                  rest: { opacity: 0 },
                  active: { opacity: 1 }
                }}
                style={{
                  background: mousePosition.id === cert.title 
                    ? `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, ${theme.glow}, transparent 60%)` 
                    : `radial-gradient(400px circle at 50% 50%, ${theme.glow}, transparent 70%)`
                }}
              >
                {/* Mobile-only scanning light effect */}
                <motion.div 
                  className="sm:hidden absolute inset-0 opacity-20"
                  animate={{
                    background: [
                      `radial-gradient(300px circle at 0% 50%, ${theme.glow}, transparent 60%)`,
                      `radial-gradient(300px circle at 100% 50%, ${theme.glow}, transparent 60%)`,
                      `radial-gradient(300px circle at 0% 50%, ${theme.glow}, transparent 60%)`,
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
              
              <div className="research-card-topbar items-start relative z-10">
                <div className="flex flex-col gap-2">
                  <motion.span 
                    variants={{
                      rest: { opacity: 0.6 },
                      active: { opacity: 1 }
                    }}
                    className={`tech-pill transition-all duration-500 w-fit border-white/5 ${theme.pill}`}
                  >
                    {cert.issuer}
                  </motion.span>
                  <span className="research-year opacity-50">{cert.year}</span>
                </div>
                {cert.logo && (
                  <div className="relative w-10 h-10">
                    <motion.img 
                      src={cert.logo} 
                      alt={`${cert.issuer} Logo`} 
                      variants={{
                        rest: { filter: 'grayscale(1) brightness(0.8) sepia(1) saturate(5) hue-rotate(5deg)' },
                        active: { filter: 'grayscale(0) brightness(1) sepia(0) saturate(1) hue-rotate(0deg)' }
                      }}
                      className="w-full h-full object-contain transition-all duration-500"
                    />
                    <motion.div 
                      className="absolute inset-0 rounded-full blur-[4px]"
                      variants={{
                        rest: { opacity: 0 },
                        active: { opacity: 0.6 }
                      }}
                      transition={{ duration: 0.5 }}
                      style={{ background: theme.color, mixBlendMode: 'color' }}
                    />
                  </div>
                )}
              </div>

              <div className="relative z-10 flex-1 flex flex-col">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-stone-500 mb-2 mt-4">
                  {cert.foundation}
                </p>

                <h3 className="research-title" style={{ fontSize: '1.45rem', marginBottom: '12px' }}>{cert.title}</h3>
                
                {cert.id && (
                  <p className="font-mono text-[10px] text-[#C7B27A] uppercase tracking-widest mb-6 opacity-60">
                    Cred ID: {cert.id}
                  </p>
                )}

                <div className="flex-1">
                  <div className="mb-8">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#C7B27A] mb-3 opacity-80">Strategic Rationale</p>
                    <p className="text-sm text-stone-400 leading-relaxed italic">
                      {cert.rationale}
                    </p>
                  </div>

                  <div className="mb-6">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-3 group-hover:text-[#C7B27A]/80 transition-colors flex items-center gap-2">
                       <span className="w-[1px] h-3 bg-stone-600/60" /> Validated Competencies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cert.competencies.map((comp) => (
                        <motion.span 
                          key={comp} 
                          variants={{
                            rest: { brightness: 1 },
                            active: { brightness: 1.2 }
                          }}
                          className={`tech-pill text-[10px] ${tagTone(comp)} transition-all`}
                        >
                          {comp}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                variants={{
                  rest: { scaleX: 0.8, opacity: 0.2 },
                  active: { scaleX: 1, opacity: 1 }
                }}
                transition={{ duration: 0.6 }}
                className="research-card-line bg-[#C7B27A]"
                style={{ height: '1px' }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const Home = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeJourneyIndex, setActiveJourneyIndex] = useState(0);
  const [activeMetric, setActiveMetric] = useState(portfolioData.metrics[0].label);
  const [loadScene, setLoadScene] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const load = () => setLoadScene(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(load, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(load, 700);
    return () => window.clearTimeout(id);
  }, []);

  const handleEmailSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${contactForm.name || 'Website visitor'}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
    );
    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div id="home" className="overflow-hidden">
      <section className="relative min-h-screen px-6 pt-28 pb-20 flex items-center hero-section">
        <div className="absolute inset-0 z-0">
          {loadScene ? (
            <Suspense fallback={<div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(199,178,122,0.12),transparent_28rem)]" />}>
              <ThreeHeroScene />
            </Suspense>
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(199,178,122,0.12),transparent_28rem)]" />
          )}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(199,178,122,0.16),transparent_28%),linear-gradient(90deg,#0B0B0F_0%,rgba(11,11,15,0.92)_38%,rgba(11,11,15,0.52)_100%)]" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto w-full grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <motion.div initial="hidden" animate="show">
            <motion.p variants={fadeUp} className="section-kicker mb-6">
              Product strategy · AI systems · FinTech intelligence
            </motion.p>
            <motion.h1 variants={fadeUp} custom={0.08} className="hero-heading max-w-5xl">
              I build products that feel inevitable.
            </motion.h1>
            <motion.p variants={fadeUp} custom={0.16} className="mt-8 max-w-xl text-lg text-stone-300 leading-relaxed">
              Chaitanya Khurana turns raw technical systems into sharp product stories, working across AI, data, healthcare, and fintech.
            </motion.p>
            <motion.div variants={fadeUp} custom={0.24} className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary">See the work</a>
              <a href="#journey" className="btn-secondary">Read the journey</a>
            </motion.div>
            <motion.a
              variants={fadeUp}
              custom={0.32}
              href="#studio"
              className="group mt-8 inline-flex max-w-xl items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-2 pl-2 pr-5 text-sm text-stone-300 no-underline transition hover:border-[#C7B27A]/40 hover:bg-white/[0.07] hover:text-white"
            >
              <span className="rounded-full bg-[#C7B27A]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C7B27A]">
                CubicTech
              </span>
              <span>
                My studio. I build websites, web apps &amp; AI for businesses
                <span className="ml-1 inline-block transition group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="hidden lg:block"
          >
            <div className="hero-manifesto">
              <p className="section-kicker mb-6">Operating principle</p>
              <p className="text-3xl font-semibold tracking-normal text-white leading-tight">
                Make the complex usable, the measurable memorable, and the product impossible to ignore.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <MetricsStrip activeMetric={activeMetric} setActiveMetric={setActiveMetric} />

      <section id="projects" className="section-shell">
        <SectionHeader
          kicker="Selected projects"
          title="A portfolio of useful systems, not template case studies."
          copy="The work spans fintech decisioning, edge AI, healthcare operations, business intelligence, and web experiences."
        />
        <ProjectWorkbench
          activeProjectIndex={activeProjectIndex}
          setActiveProjectIndex={setActiveProjectIndex}
        />
      </section>

      <section id="journey" className="section-shell">
        <SectionHeader
          kicker="Journey + experience"
          title="The path from engineer to product operator."
          copy="Each role added a new layer: cloud foundations, data science, release quality, and now end-to-end AI product delivery."
        />
        <JourneyTheater activeIndex={activeJourneyIndex} setActiveIndex={setActiveJourneyIndex} />
      </section>

      <section id="skills" className="section-shell">
        <SectionHeader
          kicker="Skills"
          title="A creative toolkit for product work with technical depth."
          copy="Built around three constellations: product leadership, AI/data engineering, and cloud ecosystem execution."
        />
        <SkillsConstellation />
      </section>

      <section id="research" className="section-shell">
        <SectionHeader
          kicker="Research + patent"
          title="The technical foundation is part of the character."
          copy="Peer-reviewed research and registered design IP stay visible because credibility should have a paper trail."
        />
        <ResearchShowcase />
      </section>

      <section id="credentials" className="section-shell py-24">
        <SectionHeader
          kicker="Credentials"
          title="Academic foundation and industry authority."
          copy="Validated expertise across AI systems, data engineering, and cloud architecture from global leaders in the space."
        />
        <CredentialsShowcase />
      </section>

      <StudioSection />

      <section id="contact" className="section-shell pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="contact-panel"
        >
          <div>
            <p className="section-kicker mb-6">Contact</p>
            <h2 className="editorial-heading max-w-3xl">Have a system worth shaping?</h2>
            <p className="mt-6 max-w-xl text-stone-400 leading-relaxed">
              Open to strategic PM engagements, AI product partnerships, and consulting across product, data, and automation.
            </p>
            <form onSubmit={handleEmailSubmit} className="mt-10 grid gap-4">
              <input
                type="text"
                value={contactForm.name}
                onChange={(event) => setContactForm((current) => ({ ...current, name: event.target.value }))}
                placeholder="Your name"
                className="input-field"
                required
              />
              <input
                type="email"
                value={contactForm.email}
                onChange={(event) => setContactForm((current) => ({ ...current, email: event.target.value }))}
                placeholder="Your email"
                className="input-field"
                required
              />
              <textarea
                value={contactForm.message}
                onChange={(event) => setContactForm((current) => ({ ...current, message: event.target.value }))}
                placeholder="Tell me what you are building"
                className="input-field min-h-[140px] resize-none"
                required
              />
              <button type="submit" className="btn-primary w-fit">
                Send Message
              </button>
            </form>
          </div>
          <div className="grid gap-3">
            <a href={`mailto:${portfolioData.email}`} className="contact-link">{portfolioData.email}</a>
            <a href="https://linkedin.com/in/chaitanya-khurana" target="_blank" rel="noreferrer" className="contact-link accent-linkedin">
              <LinkedInIcon className="h-5 w-5" />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/CHAITANYA-2002" target="_blank" rel="noreferrer" className="contact-link accent-github">
              <GitHubIcon className="h-5 w-5" />
              <span>GitHub</span>
            </a>
            <a href="https://wa.me/917976989699" target="_blank" rel="noreferrer" className="whatsapp-button mt-3">
              <span className="whatsapp-dot" />
              WhatsApp
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
