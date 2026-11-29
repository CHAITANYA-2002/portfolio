import { portfolioData } from '../../data/portfolio';
import Reveal from './Reveal';

const { patents, publications, certifications, education } = portfolioData;

const FeatureCard = ({ kicker, title, meta, href, linkLabel }) => (
  <Reveal className="a-tile flex flex-col justify-between p-9 md:p-11">
    <div>
      <p className="a-eyebrow">{kicker}</p>
      <h3 className="mt-3 text-[26px] font-bold leading-tight tracking-[-0.03em] text-white md:text-[32px]">{title}</h3>
      <p className="a-body mt-3 text-[15px]">{meta}</p>
    </div>
    <a href={href} target="_blank" rel="noreferrer" className="a-link mt-8 text-[15px]">
      {linkLabel} <span aria-hidden="true">↗</span>
    </a>
  </Reveal>
);

// Patent, peer-reviewed research, certifications and degree in one place.
const Credentials = () => {
  const patent = patents[0];
  const paper = publications[0];
  const degree = education[0];

  return (
    <section id="credentials" className="a-section bg-[#0a0a0b]">
      <div className="a-shell">
        <Reveal className="mb-16 text-center">
          <p className="a-eyebrow">Credentials</p>
          <h2 className="a-headline mx-auto mt-3 max-w-[17ch]">
            The paper trail <span className="text-[var(--a-muted)]">behind the work.</span>
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          <FeatureCard
            kicker={`${patent.type} · ${patent.year}`}
            title={patent.title}
            meta={`${patent.coAuthors}. ${patent.publisher}. ${patent.id}.`}
            href={patent.href}
            linkLabel="Indian patent search"
          />
          <FeatureCard
            kicker={`${paper.publisher} ${paper.type} · ${paper.year}`}
            title={paper.title}
            meta={`${paper.coAuthors}. ${paper.venue}.`}
            href={paper.href}
            linkLabel="Read on IEEE"
          />
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} delay={(index % 4) * 0.05} className="a-tile p-7">
              <p className="text-sm font-semibold text-[var(--a-muted)]">
                {cert.issuer}{cert.id ? ` · ${cert.id}` : ''}
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.02em] text-white">{cert.title}</p>
              <p className="mt-3 text-sm text-[var(--a-muted)]">{cert.year}</p>
            </Reveal>
          ))}
          <Reveal className="a-tile p-7 sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-semibold text-[var(--a-muted)]">Education</p>
            <p className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.02em] text-white">{degree.degree}</p>
            <p className="mt-3 text-sm text-[var(--a-muted)]">
              {degree.university} · GPA {degree.gpa}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
