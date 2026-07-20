import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import { useRevealSpotlight } from '../lib/reveal';
import { Magnetic } from '../components/ui';

export default function ContactCTA() {
  const { ref, onPointerMove } = useRevealSpotlight();

  return (
    <section className="section shell">
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        className="reveal spotlight relative overflow-hidden rounded-[var(--r-lg)] border border-[var(--color-line-2)] bg-[var(--color-ink-2)] px-7 py-16 text-center md:px-16 md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(199,178,122,0.14),transparent)]"
        />

        <p className="mono-label mono-label--brass">Contact</p>

        <h2 className="heading mx-auto mt-6 max-w-[18ch] text-[var(--color-text-1)]">
          Have a system worth shaping?
        </h2>

        <p className="lede mx-auto mt-6 text-center">
          Open to product engagements, AI partnerships, and consulting across product, data
          and automation. Usually replying within a day.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <Link to="/contact" className="btn btn-primary">
              Start a conversation <span aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <a href={`mailto:${portfolioData.email}`} className="btn btn-ghost">
            {portfolioData.email}
          </a>
        </div>
      </div>
    </section>
  );
}
