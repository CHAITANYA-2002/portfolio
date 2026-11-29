import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';
import ContactForm from '../components/contact/ContactForm';
import ContactMethods from '../components/contact/ContactMethods';
import LiveStatus from '../components/apple/LiveStatus';
import Reveal from '../components/apple/Reveal';
import useSpotlight from '../components/apple/useSpotlight';

const MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113874.28932785646!2d75.71391696013322!3d26.885447917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db61232b11f07%3A0x2ff2efcdfdc3ae13!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1713524000000!5m2!1sen!2sin';

const facts = [
  ['Based in', 'Jaipur, India'],
  ['Time zone', 'IST · UTC+5:30'],
  ['Works with', 'Teams in any time zone'],
  ['Open to', 'PM roles, AI builds, consulting'],
];

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
});

const Contact = () => {
  useSpotlight();
  const { email } = portfolioData;

  return (
    <div className="apple a-grain min-h-screen overflow-x-clip pb-32">
      <section className="relative pt-36 pb-16 md:pt-44 md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-20 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(41,151,255,0.18),transparent)] blur-2xl"
        />
        <div className="a-shell relative text-center">
          <motion.div {...rise(0)} className="mb-7 flex justify-center">
            <LiveStatus />
          </motion.div>
          <motion.h1 {...rise(0.06)} className="a-display mx-auto max-w-[12ch]">
            Let’s build <span className="a-grad a-grad-live">what’s next.</span>
          </motion.h1>
          <motion.p {...rise(0.14)} className="a-lede mx-auto mt-7 max-w-[36ch]">
            A role, an AI product, or a website for your business. Tell me what you’re working on and I’ll reply
            personally.
          </motion.p>
        </div>
      </section>

      <div className="a-shell">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <ContactForm fallbackEmail={email} />
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.06}>
              <ContactMethods email={email} />
            </Reveal>

            <Reveal delay={0.1} className="a-tile overflow-hidden">
              <div className="relative aspect-[16/10]">
                <iframe
                  title="Map of Jaipur, India"
                  src={MAP_URL}
                  className="absolute inset-0 h-full w-full border-0"
                  style={{ filter: 'invert(0.92) hue-rotate(180deg) saturate(0.6) brightness(0.9)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-5 pb-4 pt-12">
                  <p className="flex items-center gap-2 text-[14px] font-semibold text-white">
                    <span className="a-live-dot" aria-hidden="true" /> Jaipur, Rajasthan
                  </p>
                  <p className="a-mono mt-1">26.91° N · 75.79° E</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="a-tile mt-6 grid grid-cols-2 gap-px overflow-hidden bg-white/[0.06] md:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-[#101012] px-6 py-6">
              <p className="a-mono">{label}</p>
              <p className="mt-2 text-[16px] font-semibold tracking-[-0.015em] text-white">{value}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-24 text-center">
          <p className="a-eyebrow">Not ready to talk yet?</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <Link to="/#projects" className="a-link">Browse all projects ›</Link>
            <Link to="/experiments" className="a-link">Explore the lab ›</Link>
            <a href="https://cubictech.pages.dev" target="_blank" rel="noreferrer" className="a-link">Visit CubicTech ↗</a>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
