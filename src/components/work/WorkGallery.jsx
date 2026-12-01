import BrowserFrame from '../apple/BrowserFrame';
import Reveal from '../apple/Reveal';
import MaskedText from '../apple/motion/MaskedText';

// The product, screen by screen. Each frame wipes open as it arrives.
const Screen = ({ screen, number, accent, urlLabel }) => (
  <figure className="m-0">
    <Reveal className="mx-auto mb-10 max-w-[720px] text-center">
      <p className="a-mono" style={{ color: accent }}>
        {String(number).padStart(2, '0')}
      </p>
      <MaskedText as="h3" className="a-headline mt-3" parts={[{ text: screen.title }]} />
      <figcaption className="a-lede mx-auto mt-4 max-w-[36ch]">{screen.caption}</figcaption>
    </Reveal>
    <BrowserFrame src={screen.src} alt={`${screen.title}: ${screen.caption}`} url={urlLabel} />
  </figure>
);

const WorkGallery = ({ screens, meta }) => {
  if (!screens?.length) return null;

  return (
    <section className="a-section" aria-label="Inside the product">
      <div className="mx-auto w-full max-w-[1120px] px-[22px]">
        <Reveal className="mb-20 text-center">
          <p className="a-eyebrow">Inside the product</p>
          <MaskedText
            className="a-headline mx-auto mt-3 max-w-[18ch]"
            parts={[{ text: 'See it,' }, { text: 'screen by screen.', className: 'text-[var(--a-muted)]' }]}
          />
        </Reveal>
        <div className="grid gap-32 md:gap-44">
          {screens.map((screen, index) => (
            <Screen key={screen.src} screen={screen} number={index + 1} accent={meta.accent} urlLabel={meta.urlLabel} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkGallery;
