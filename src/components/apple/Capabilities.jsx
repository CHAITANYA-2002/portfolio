import { capabilities, industries } from '../../data/showcase';
import Reveal from './Reveal';
import ScrollScene from './motion/ScrollScene';
import MaskedText from './motion/MaskedText';

const CapabilityTile = ({ item, index }) => (
  <Reveal
    delay={(index % 4) * 0.07}
    y={90}
    scale={0.94}
    className={`a-tile a-spot flex min-h-[230px] flex-col justify-between p-8 ${item.wide ? 'md:col-span-2' : ''}`}
    style={{ '--spot': `${item.accent}24`, '--edge': item.accent }}
  >
    <div>
      <span
        aria-hidden="true"
        className="block h-1.5 w-10 rounded-full"
        style={{ background: item.accent, boxShadow: `0 0 24px ${item.accent}` }}
      />
      <h3 className="mt-6 text-[24px] font-bold leading-tight tracking-[-0.03em] text-white md:text-[28px]">
        {item.title}
      </h3>
      <p className="a-body mt-3 max-w-[46ch] text-[16px]">{item.proof}</p>
    </div>
    <div className="mt-6 flex flex-wrap gap-2">
      {item.tags.map((tag) => (
        <span key={tag} className="a-chip">{tag}</span>
      ))}
    </div>
  </Reveal>
);

// The breadth section: one person, the whole stack, many industries.
const Capabilities = () => (
  <ScrollScene kind="curtain" as="section" id="range" className="a-section bg-[#0a0a0b]">
    <div className="a-shell">
      <Reveal className="mb-16 text-center">
        <p className="a-eyebrow">Range</p>
        <MaskedText
          className="a-headline mx-auto mt-3 max-w-[15ch]"
          parts={[{ text: 'One person.' }, { text: 'The whole stack.', className: 'a-grad', keep: true }]}
        />
        <p className="a-lede mx-auto mt-6 max-w-[38ch]">
          Strategy, AI, data, code, cloud and quality. Most teams hire five people for this.
        </p>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-4">
        {capabilities.map((item, index) => (
          <CapabilityTile key={item.title} item={item} index={index} />
        ))}
      </div>

      <Reveal className="mt-16 text-center">
        <p className="text-sm text-[var(--a-muted)]">Shipped for</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-3">
          {industries.map((industry) => (
            <li key={industry} className="a-chip px-4 py-2 text-[15px] text-white">{industry}</li>
          ))}
        </ul>
      </Reveal>
    </div>
  </ScrollScene>
);

export default Capabilities;
