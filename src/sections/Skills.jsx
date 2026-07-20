import { useMemo, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { useReducedMotion } from '../lib/hooks';
import { useReveal } from '../lib/reveal';
import { SectionHead } from '../components/ui';

const NOTES = {
  'Product & Business Strategy':
    'Deciding what to build and being able to defend it — north-star metrics, PRDs, pricing, and the stakeholder conversations that keep a roadmap alive.',
  'AI & Data Engineering':
    'The production side of AI — retrieval, evaluation, prompt optimisation and the MLOps needed to keep a model honest after launch.',
  'Data & Business Intelligence':
    'Turning warehouse tables into a decision. Deep SQL, cohort analysis, and dashboards that leadership actually opens.',
  'Cloud & System Architecture':
    'The foundation everything else sits on — service boundaries, API contracts, auth, and infrastructure that survives load.',
};

const RADII = [92, 130, 168, 206];

export default function Skills() {
  const categories = useMemo(() => Object.entries(portfolioData.skills), []);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const orbitRef = useReveal();
  const [activeName, activeSkills] = categories[active];

  return (
    <section id="skills" className="section shell scroll-mt-24">
      <SectionHead
        index="03"
        kicker="Capabilities"
        title="Four orbits, one operating range."
        copy="Product judgement on the outside, systems depth underneath. Select an orbit to read what sits in it."
      />

      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-16">
        {/* ── Orbital map ─────────────────────────────────── */}
        <div
          ref={orbitRef}
          className="reveal relative mx-auto hidden w-full max-w-[460px] sm:block"
          aria-hidden="true"
        >
          <svg viewBox="0 0 460 460" className="w-full">
            <defs>
              <radialGradient id="core-glow">
                <stop offset="0%" stopColor="#C7B27A" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#C7B27A" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="230" cy="230" r="120" fill="url(#core-glow)" />

            {categories.map(([name, skills], ci) => {
              const r = RADII[ci];
              const isActive = ci === active;
              const period = 46 + ci * 13;

              return (
                <g key={name}>
                  <circle
                    cx="230"
                    cy="230"
                    r={r}
                    fill="none"
                    stroke={isActive ? '#C7B27A' : 'rgba(255,255,255,0.07)'}
                    strokeOpacity={isActive ? 0.5 : 1}
                    strokeWidth="1"
                  />

                  <g
                    style={
                      reduced
                        ? undefined
                        : {
                            transformOrigin: '230px 230px',
                            animation: `orbit ${period}s linear infinite${ci % 2 ? ' reverse' : ''}`,
                          }
                    }
                  >
                    {skills.map((skill, si) => {
                      const angle = (si / skills.length) * Math.PI * 2;
                      return (
                        <circle
                          key={skill}
                          cx={230 + Math.cos(angle) * r}
                          cy={230 + Math.sin(angle) * r}
                          r={isActive ? 3.6 : 2}
                          fill={isActive ? '#E3D3A4' : 'rgba(255,255,255,0.28)'}
                          style={{ transition: 'r 400ms var(--ease-out), fill 400ms var(--ease-out)' }}
                        />
                      );
                    })}
                  </g>
                </g>
              );
            })}

            <circle cx="230" cy="230" r="5" fill="#C7B27A" />
          </svg>

          <style>{`@keyframes orbit { to { transform: rotate(360deg); } }`}</style>
        </div>

        {/* ── Selector + readout ───────────────────────────── */}
        <div>
          <div role="tablist" aria-label="Capability orbits" className="space-y-px">
            {categories.map(([name], ci) => {
              const isActive = ci === active;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="orbit-readout"
                  onClick={() => setActive(ci)}
                  className={`group flex w-full items-center gap-4 border-b border-[var(--color-line-1)] py-4 text-left transition-colors ${
                    isActive ? 'text-[var(--color-text-1)]' : 'text-[var(--color-text-2)] hover:text-[var(--color-text-1)]'
                  }`}
                >
                  <span className={`mono-label ${isActive ? 'mono-label--brass' : ''}`}>
                    {String(ci + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 font-medium">{name}</span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? 'bg-[var(--color-brass)]' : 'bg-[var(--color-line-3)]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div id="orbit-readout" className="mt-8 min-h-[15rem]">
            {/* Keying on the active category restarts the CSS enter
                animation, which is all the crossfade ever did. */}
            <div key={activeName} className="anim-rise">
                <p className="max-w-[58ch] text-[var(--color-text-2)]">{NOTES[activeName]}</p>

                {/* Plain <li> with a CSS stagger — a motion component per tag
                    put a dozen extra animation instances on first paint. */}
                <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
                  {activeSkills.map((skill, i) => (
                    <li key={skill} className="tag tag-pop" style={{ animationDelay: `${i * 22}ms` }}>
                      {skill}
                    </li>
                  ))}
                </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
