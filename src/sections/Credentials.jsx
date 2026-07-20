import { portfolioData } from '../data/portfolio';
import { useReveal, useRevealSpotlight } from '../lib/reveal';
import { SectionHead, TagRow } from '../components/ui';

function CertCard({ cert, index }) {
  const { ref, onPointerMove } = useRevealSpotlight(Math.min(index * 60, 300));

  return (
    <article
      ref={ref}
      onPointerMove={onPointerMove}
      className="reveal spotlight flex flex-col rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-6 transition-colors duration-300 hover:border-[var(--color-line-3)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--color-text-1)]">{cert.issuer}</p>
          <p className="mono-label mt-1">{cert.year}</p>
        </div>
        {cert.logo && (
          <img
            src={cert.logo}
            alt=""
            width="32"
            height="32"
            loading="lazy"
            decoding="async"
            className="h-8 w-8 object-contain opacity-45 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
      </div>

      <h3 className="mt-6 text-[17px] font-semibold leading-snug text-[var(--color-text-1)]">
        {cert.title}
      </h3>

      {cert.id && <p className="mono-label mono-label--brass mt-2">{cert.id}</p>}

      <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-text-2)]">
        {cert.rationale}
      </p>

      <div className="mt-6">
        <TagRow items={cert.competencies} label="Validated" />
      </div>
    </article>
  );
}

export default function Credentials() {
  const { education, certifications } = portfolioData;
  const eduRef = useReveal();

  return (
    <section id="credentials" className="section shell scroll-mt-24">
      <SectionHead
        index="05"
        kicker="Credentials"
        title="The formal record."
        copy="A CS degree with the dissertation that started the pattern, plus vendor certifications across AI, data and cloud."
      />

      {education.map((edu) => (
        <div
          key={edu.degree}
          ref={eduRef}
          className="reveal grid gap-8 rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-7 md:grid-cols-2 md:gap-12 md:p-10"
        >
          <div>
            <p className="mono-label mono-label--brass">{edu.duration}</p>
            <h3 className="heading mt-4 text-[var(--color-text-1)]">{edu.degree}</h3>
            <p className="mt-4 text-[var(--color-text-2)]">
              {edu.university} · {edu.location}
            </p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="readout text-[var(--step-3)]">{edu.gpa.split(' / ')[0]}</span>
              <span className="mono-label">/ {edu.gpa.split(' / ')[1]} GPA</span>
            </div>
          </div>

          <div className="space-y-7">
            <div className="border-l border-[var(--color-brass)] pl-5">
              <p className="mono-label mb-3">Dissertation</p>
              <p className="text-[var(--color-text-2)]">{edu.dissertation}</p>
            </div>
            <TagRow items={edu.modules} label="Core modules" />
          </div>
        </div>
      ))}

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <CertCard key={cert.title} cert={cert} index={i} />
        ))}
      </div>
    </section>
  );
}
