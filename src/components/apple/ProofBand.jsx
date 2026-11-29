import { portfolioData } from '../../data/portfolio';
import { credibility } from '../../data/showcase';
import BrandMark from './BrandMark';
import CountUp from './CountUp';
import Reveal from './Reveal';

const suffixFor = (suffix) => (suffix === 'y' ? ' yrs' : suffix);

const stats = [
  ...portfolioData.metrics.map((metric) => ({
    value: metric.value,
    suffix: suffixFor(metric.suffix),
    label: metric.label,
  })),
  { value: portfolioData.certifications.length, suffix: '', label: 'Industry certifications' },
];

// Big numbers first, then the names that back them up.
const ProofBand = () => (
  <section className="pt-10 pb-24 md:pb-32">
    <div className="a-shell">
      <div className="grid grid-cols-2 gap-y-12 md:grid-cols-5">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.06} className="text-center last:col-span-2 md:last:col-span-1">
            <p className="a-grad a-grad-live text-[44px] font-bold leading-none tracking-[-0.04em] md:text-[56px]">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mx-auto mt-3 max-w-[16ch] text-sm leading-snug text-[var(--a-muted)]">{stat.label}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-24">
        <p className="text-center text-sm text-[var(--a-muted)]">Experience and credentials from</p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-5">
          {credibility.map((item) => (
            <li
              key={item.name}
              className="group flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em] text-[#6e6e73] transition-colors hover:text-white md:text-lg"
              title={item.note}
            >
              <BrandMark
                vendor={item.vendor}
                label={item.monogram}
                className="h-6 w-6 opacity-60 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              />
              {item.name}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default ProofBand;
