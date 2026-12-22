import { portfolioData } from '../../data/portfolio';
import ContactForm from '../contact/ContactForm';
import ContactMethods from '../contact/ContactMethods';
import Reveal from './Reveal';
import MaskedText from './motion/MaskedText';
import ScrollScene from './motion/ScrollScene';

const STUDIO_CONTACT_URL = `${portfolioData.studioUrl}/contact`;

// The closing section of the home page: the inline contact form, with every other way to
// reach me beside it (below it on phones).
const ContactCTA = () => (
  <section id="contact" className="a-section pt-10">
    <div className="a-shell">
      <ScrollScene kind="grow" className="text-center">
        <p className="a-eyebrow">Contact</p>
        <MaskedText
          className="a-display mx-auto mt-3 max-w-[12ch]"
          parts={[{ text: 'Let’s build' }, { text: 'what’s next.', className: 'a-grad', keep: true }]}
        />
        <p className="a-lede mx-auto mt-7 max-w-[36ch]">
          Product roles, AI builds and consulting. Based in {portfolioData.location}, working with teams anywhere.
        </p>
      </ScrollScene>

      <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-[1.35fr_1fr]">
        <Reveal y={32}>
          <ContactForm idPrefix="home-contact" />
        </Reveal>
        <Reveal y={32} delay={0.08} className="flex flex-col gap-6">
          <ContactMethods email={portfolioData.email} />
          <div className="a-tile p-6">
            <p className="a-mono">Need a business website or app?</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--a-soft)]">
              Websites, web apps and AI workflows for small teams run through CubicTech, my studio. You work directly with me, from the first call to launch.
            </p>
            <a href={STUDIO_CONTACT_URL} target="_blank" rel="noreferrer" className="a-link mt-2 text-[15px]">
              Hire the studio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default ContactCTA;
