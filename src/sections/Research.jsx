import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { EASE, viewportOnce } from '../lib/motion';
import { useSpotlight } from '../lib/hooks';
import { SectionHead, TagRow } from '../components/ui';

function MetaRow({ term, children }) {
  if (!children) return null;
  return (
    <div className="grid grid-cols-[8rem_1fr] gap-4 border-t border-[var(--color-line-1)] py-2.5 text-sm">
      <dt className="mono-label pt-0.5">{term}</dt>
      {/* min-w-0: grid items default to min-width:auto and won't shrink below
          an unbroken token, so a long DOI escapes the card without it. */}
      <dd className="m-0 min-w-0 break-words text-[var(--color-text-2)]">{children}</dd>
    </div>
  );
}

function RecordCard({ item, index }) {
  const { ref, onPointerMove } = useSpotlight();

  return (
    <motion.article
      ref={ref}
      onPointerMove={onPointerMove}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
      className="spotlight group relative flex flex-col rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-7 transition-colors duration-300 hover:border-[var(--color-line-3)] md:p-9"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="tag tag--lit">{item.type}</span>
        <span className="mono-label">{item.year}</span>
      </div>

      <h3 className="subheading mt-6 text-[var(--color-text-1)]">
        <a
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          className="after:absolute after:inset-0"
        >
          {item.title}
        </a>
      </h3>

      <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-2)]">{item.description}</p>

      <dl className="m-0 mt-7">
        <MetaRow term="Published in">{item.publisher}</MetaRow>
        <MetaRow term="Conference">{item.venue}</MetaRow>
        <MetaRow term="DOI">{item.doi}</MetaRow>
        <MetaRow term="Authority">{item.authority}</MetaRow>
        <MetaRow term="Application">{item.id}</MetaRow>
        <MetaRow term="Status">{item.status}</MetaRow>
        <MetaRow term="Contribution">{item.coAuthors}</MetaRow>
      </dl>

      <div className="mt-7 space-y-4">
        <TagRow items={item.techStack} label="Stack" lit />
        <TagRow items={item.hardSkills} label="Methods" />
      </div>

      <p className="link-draw mt-8 self-start">
        View record
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          ↗
        </span>
      </p>
    </motion.article>
  );
}

export default function Research() {
  const records = [...portfolioData.publications, ...portfolioData.patents];

  return (
    <section id="research" className="section shell scroll-mt-24">
      <SectionHead
        index="04"
        kicker="Research &amp; IP"
        title="Credibility with a paper trail."
        copy="Peer-reviewed research and a registered design patent — the part of the record that an external body had to agree with."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {records.map((item, i) => (
          <RecordCard key={item.href} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
