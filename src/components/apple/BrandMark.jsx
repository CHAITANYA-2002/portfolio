// Small vector brand marks for credentials and the "experience from" strip.
// Drawn as simple shapes so they stay crisp at any size and weigh nothing.

const Microsoft = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022" />
    <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00" />
    <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF" />
    <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900" />
  </svg>
);

const Databricks = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#FF3621" strokeWidth="2.2" strokeLinejoin="round">
    <path d="M12 3 21 8l-9 5-9-5 9-5Z" fill="#FF3621" stroke="none" />
    <path d="m3 12.2 9 5 9-5" />
    <path d="m3 16.4 9 5 9-5" />
  </svg>
);

const Oracle = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="6.5" width="20" height="11" rx="5.5" fill="none" stroke="#C74634" strokeWidth="3" />
  </svg>
);

const Aws = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <text x="12" y="12.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#F5F5F7" fontFamily="Inter, Arial, sans-serif">
      aws
    </text>
    <path d="M4.5 15.2c4.6 2.8 10.4 2.8 15 0" fill="none" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" />
    <path d="m17.4 14.2 2.3.9-.6 2.3" fill="none" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Ieee = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.5 21.5 12 12 21.5 2.5 12Z" fill="#00629B" />
    <text x="12" y="14.2" textAnchor="middle" fontSize="5.6" fontWeight="800" fill="#fff" fontFamily="Inter, Arial, sans-serif">
      IEEE
    </text>
  </svg>
);

const Monogram = ({ label }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="7" fill="#1d1d1f" stroke="rgba(255,255,255,0.14)" />
    <text x="12" y="15.4" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f5f5f7" fontFamily="Inter, Arial, sans-serif">
      {label}
    </text>
  </svg>
);

const marks = {
  microsoft: Microsoft,
  databricks: Databricks,
  oracle: Oracle,
  aws: Aws,
  ieee: Ieee,
};

// Company logos taken from each company's own website or documents.
const imageMarks = {
  celebal: { src: '/assets/logos/celebal.png', alt: 'Celebal Technologies' },
  cyntexa: { src: '/assets/logos/cyntexa.png', alt: 'Cyntexa' },
  aru: { src: '/assets/logos/aru.png', alt: 'Aru Technologies' },
};

const BrandMark = ({ vendor, label = '', className = 'h-6 w-6' }) => {
  const image = imageMarks[vendor];
  if (image) {
    return (
      <span className={`a-mark inline-flex shrink-0 overflow-hidden rounded-[28%] ${className}`}>
        <img src={image.src} alt="" width="128" height="128" loading="lazy" className="h-full w-full object-cover" />
      </span>
    );
  }
  const Mark = marks[vendor];
  return <span className={`a-mark inline-flex shrink-0 ${className}`}>{Mark ? <Mark /> : <Monogram label={label} />}</span>;
};

export default BrandMark;
