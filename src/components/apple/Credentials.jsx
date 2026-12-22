import { portfolioData } from '../../data/portfolio';
import BrandMark from './BrandMark';
import brandColors from './brandColors';
import Reveal from './Reveal';
import MaskedText from './motion/MaskedText';
import ScrollScene from './motion/ScrollScene';

const MUTED = 'text-[var(--a-muted)]';

const { patents, publications, certifications, education } = portfolioData;

const glow = (color) => ({ '--spot': `${color}26`, '--edge': color });

const ResearchCard = ({ vendor, kicker, status, title, lines, href, linkLabel, color }) => (
  <Reveal className="a-tile a-spot flex flex-col justify-between p-7 sm:p-9 md:p-11" style={glow(color)}>
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="a-mono" style={{ color }}>{kicker}</p>
        <BrandMark vendor={vendor} label="IN" className="h-7 w-7" />
      </div>
      <h3 className="mt-5 text-[26px] font-bold leading-[1.1] tracking-[-0.03em] text-white md:text-[32px]">{title}</h3>
      <dl className="mt-6 space-y-2">
        {lines.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[80px_1fr] gap-3 text-[14px] sm:grid-cols-[96px_1fr]">
            <dt className="a-mono pt-[3px]">{label}</dt>
            <dd className="text-[var(--a-soft)]">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
    <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <span className="inline-flex items-center gap-2 text-[13px] text-[#30d158]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#30d158]" aria-hidden="true" /> {status}
      </span>
      <a href={href} target="_blank" rel="noreferrer" className="a-link whitespace-nowrap text-[15px]">
        {linkLabel} <span aria-hidden="true">↗</span>
      </a>
    </div>
  </Reveal>
);

const CertCard = ({ cert, index }) => {
  const color = brandColors[cert.vendor] ?? '#2997ff';
  return (
    <Reveal delay={(index % 3) * 0.05} className="a-tile a-spot group flex flex-col p-7" style={glow(color)}>
      <div className="flex items-start justify-between gap-4">
        <BrandMark vendor={cert.vendor} className="h-9 w-9" />
        <span className="a-mono">{cert.year}</span>
      </div>
      <p className="a-mono mt-6">{cert.foundation}</p>
      <h3 className="mt-2 text-[19px] font-bold leading-snug tracking-[-0.02em] text-white">{cert.title}</h3>
      <p className="mt-1 text-[13px] text-[var(--a-muted)]">
        {cert.issuer}
        {cert.id && <span className="ml-2 rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-white/70">{cert.id}</span>}
      </p>
      <p className="mt-4 flex-1 text-[14px] leading-relaxed text-[var(--a-soft)]">{cert.rationale}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {cert.competencies.map((skill) => (
          <span key={skill} className="a-chip px-2.5 py-1 text-[11.5px] transition group-hover:border-white/20 group-hover:text-white">
            {skill}
          </span>
        ))}
      </div>
    </Reveal>
  );
};

const EducationCard = ({ degree }) => (
  <Reveal className="a-tile a-spot mt-5 grid gap-10 p-9 md:grid-cols-[1fr_1.1fr] md:p-12" style={glow('#30d158')}>
    <div>
      <p className="a-mono text-[#30d158]">Education · {degree.duration}</p>
      <h3 className="mt-4 text-[30px] font-bold leading-[1.08] tracking-[-0.035em] text-white md:text-[40px]">{degree.degree}</h3>
      <p className="mt-3 text-[16px] text-[var(--a-soft)]">{degree.university}, {degree.location}</p>
      <p className="mt-6 inline-flex items-baseline gap-2">
        <span className="a-grad text-[44px] font-bold leading-none tracking-[-0.04em]">{degree.gpa.split(' ')[0]}</span>
        <span className="text-[15px] text-[var(--a-muted)]">/ 10 GPA</span>
      </p>
    </div>
    <div className="space-y-7">
      <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-6">
        <p className="a-mono">Capstone</p>
        <p className="mt-2 text-[17px] leading-relaxed text-white/90">“{degree.dissertation}”</p>
      </div>
      <div>
        <p className="a-mono">Core modules</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {degree.modules.map((module) => (
            <span key={module} className="a-chip px-3 py-1 text-[12.5px]">{module}</span>
          ))}
        </div>
      </div>
    </div>
  </Reveal>
);

// Patent, peer-reviewed research, certifications and degree, each with its proof.
const Credentials = () => {
  const patent = patents[0];
  const paper = publications[0];

  return (
    <ScrollScene kind="curtain" as="section" id="credentials" className="a-section bg-[#0a0a0b]">
      <div className="a-shell">
        <Reveal className="mb-16 text-center">
          <p className="a-eyebrow">Credentials</p>
          <MaskedText
            className="a-headline mx-auto mt-3 max-w-[17ch]"
            parts={[{ text: 'The paper trail' }, { text: 'behind the work.', className: MUTED }]}
          />
          <p className="mx-auto mt-5 max-w-[48ch] text-[15px] text-[var(--a-muted)]">
            A published design patent, a peer-reviewed IEEE paper and {certifications.length} certifications from Microsoft,
            AWS, Databricks and Oracle.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          <ResearchCard
            vendor="patent"
            color="#ff9f0a"
            kicker={`${patent.type} · ${patent.year}`}
            status={patent.status}
            title={patent.title}
            lines={[
              ['Role', patent.coAuthors],
              ['Journal', patent.publisher],
              ['Ref', patent.id.replace('Application No: ', 'App. ')],
            ]}
            href={patent.href}
            linkLabel="Patent search"
          />
          <ResearchCard
            vendor="ieee"
            color="#2997ff"
            kicker={`${paper.publisher} ${paper.type} · ${paper.year}`}
            status="Peer-reviewed"
            title={paper.title}
            lines={[
              ['Role', paper.coAuthors],
              ['Venue', paper.venue],
              ['DOI', paper.doi],
            ]}
            href={paper.href}
            linkLabel="Read on IEEE"
          />
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <CertCard key={cert.title} cert={cert} index={index} />
          ))}
          <Reveal className="a-tile flex flex-col justify-center p-7 text-center lg:col-span-2">
            <p className="a-grad a-grad-live text-[64px] font-bold leading-none tracking-[-0.05em]">{certifications.length}</p>
            <p className="mt-2 text-[15px] text-[var(--a-soft)]">certifications across AI, data and cloud, 2024–2025.</p>
          </Reveal>
        </div>

        <EducationCard degree={education[0]} />
      </div>
    </ScrollScene>
  );
};

export default Credentials;
