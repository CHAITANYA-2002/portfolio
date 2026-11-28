import { motion } from 'framer-motion';

// Freelance work runs through CubicTech. This section tells visitors that the
// person behind this portfolio also builds for businesses, and where to go next.
const STUDIO_URL = 'https://cubictech.pages.dev';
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

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const ServiceTile = ({ service, index }) => (
  <motion.a
    variants={fadeUp}
    custom={0.12 + index * 0.06}
    href={`${STUDIO_URL}${service.path}`}
    target="_blank"
    rel="noreferrer"
    className="group flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 no-underline transition hover:-translate-y-0.5 hover:border-[#C7B27A]/40 hover:bg-white/[0.07]"
  >
    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7B27A]">
      0{index + 1}
    </span>
    <span>
      <span className="block text-xl font-semibold text-white">{service.title}</span>
      <span className="mt-2 block text-sm leading-relaxed text-stone-400">{service.copy}</span>
    </span>
    <span className="text-sm font-semibold text-stone-300 transition group-hover:text-white">
      Learn more →
    </span>
  </motion.a>
);

const StudioSection = () => (
  <section id="studio" className="section-shell">
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_85%_10%,rgba(199,178,122,0.10),transparent_26rem)] p-8 md:p-14"
    >
      <motion.p variants={fadeUp} className="section-kicker mb-5">
        Freelance studio · CubicTech
      </motion.p>
      <motion.h2 variants={fadeUp} custom={0.06} className="editorial-heading max-w-4xl">
        I also build for businesses.
      </motion.h2>
      <motion.p variants={fadeUp} custom={0.1} className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-stone-400">
        Through CubicTech, my studio, I design and ship websites, web apps and AI workflows for
        small teams. You work directly with me, from the first call to launch.
      </motion.p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <ServiceTile key={service.title} service={service} index={index} />
        ))}
      </div>

      <motion.div variants={fadeUp} custom={0.4} className="mt-12 flex flex-wrap items-center gap-4">
        <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="btn-primary">
          Visit CubicTech
        </a>
        <a href={`${STUDIO_URL}/work`} target="_blank" rel="noreferrer" className="btn-secondary">
          See live client work
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="whatsapp-button min-h-0 px-6 py-3 text-sm">
          <span className="whatsapp-dot" />
          Talk on WhatsApp
        </a>
      </motion.div>
    </motion.div>
  </section>
);

export default StudioSection;
