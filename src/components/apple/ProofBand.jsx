import { portfolioData } from '../../data/portfolio';
import { credibilityNames } from '../../data/showcase';
import Reveal from './Reveal';

const stats = [
  ...portfolioData.metrics.map((metric) => ({
    value: `${metric.value}${metric.suffix === 'y' ? ' yrs' : metric.suffix}`,
    label: metric.label,
  })),
  { value: `${portfolioData.certifications.length}`, label: 'Industry certifications' },
];

// Big numbers first, then the names that back them up.
const ProofBand = () => (
  <section className="pt-10 pb-24 md:pb-32">
    <div className="a-shell">
      <div className="grid grid-cols-2 gap-y-12 md:grid-cols-5">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.06} className="text-center last:col-span-2 md:last:col-span-1">
            <p className="a-grad text-[44px] font-bold leading-none tracking-[-0.04em] md:text-[56px]">
              {stat.value}
            </p>
            <p className="mx-auto mt-3 max-w-[16ch] text-sm leading-snug text-[var(--a-muted)]">{stat.label}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-24">
        <p className="text-center text-sm text-[var(--a-muted)]">Experience and credentials from</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {credibilityNames.map((name) => (
            <li key={name} className="text-lg font-semibold tracking-[-0.02em] text-[#6e6e73] md:text-xl">
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default ProofBand;
