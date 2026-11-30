import Reveal from './apple/Reveal';
import { portfolioData } from '../data/portfolio';
import MaskedText from './apple/motion/MaskedText';

// Freelance work runs through CubicTech. This section tells visitors that the
// person behind this portfolio also builds for businesses, and where to go next.
const STUDIO_URL = portfolioData.studioUrl;
const WHATSAPP_URL = 'https://wa.me/917976989699';

const services = [
  {
    title: 'Websites',
    copy: 'Fast, modern business sites built to turn visitors into enquiries.',
    path: '/services/web-development',
  },
  {
    title: 'Web apps',
    copy: 'The WhatsApp-and-Excel workflow, turned into software your team actually uses.',
    path: '/services/web-applications',
  },
  {
    title: 'AI automation',
    copy: 'Agents that answer, book and follow up, so repetitive work stops eating your day.',
    path: '/services/ai-solutions',
  },
  {
    title: 'Support after launch',
    copy: 'Fixes, updates and hosting handled, long after the project ships.',
    path: '/services/maintenance',
  },
];

const StudioSection = () => (
  <section id="studio" className="a-section">
    <div className="a-shell">
      <Reveal className="a-tile overflow-hidden px-7 py-16 text-center md:px-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[760px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(191,90,242,0.16),transparent)] blur-2xl"
        />
        <p className="a-eyebrow relative">CubicTech · my studio</p>
        <MaskedText
          className="a-headline relative mx-auto mt-3 max-w-[15ch]"
          parts={[{ text: 'Need it built?' }, { text: 'I build for businesses too.', className: 'a-grad', keep: true }]}
        />
        <p className="a-lede relative mx-auto mt-6 max-w-[40ch]">
          Websites, web apps and AI workflows for small teams. You work directly with me, from the first
          call to launch.
        </p>

        <div className="relative mt-14 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <a
              key={service.title}
              href={`${STUDIO_URL}${service.path}`}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded-[22px] border border-white/10 bg-white/[0.04] p-6 no-underline transition hover:-translate-y-0.5 hover:bg-white/[0.07]"
            >
              <span className="text-[19px] font-bold tracking-[-0.02em] text-white">{service.title}</span>
              <span className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--a-soft)]">{service.copy}</span>
              <span className="mt-5 text-[15px] font-medium text-[var(--a-blue)]">
                Learn more <span aria-hidden="true">›</span>
              </span>
            </a>
          ))}
        </div>

        <div className="relative mt-12 flex flex-wrap items-center justify-center gap-4">
          <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="a-btn">
            Visit CubicTech
          </a>
          <a href={`${STUDIO_URL}/work`} target="_blank" rel="noreferrer" className="a-btn a-btn-ghost">
            See client work
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="a-link">
            Talk on WhatsApp <span aria-hidden="true">›</span>
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default StudioSection;
