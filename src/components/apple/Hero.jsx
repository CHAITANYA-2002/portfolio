import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import BrowserFrame from './BrowserFrame';
import LiveStatus from './LiveStatus';
import { portfolioData } from '../../data/portfolio';

const intro = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

// Three real products, stacked like a launch keynote slide.
const HeroStack = () => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const sideShift = useTransform(scrollYProgress, [0, 0.5], [60, 0]);
  const sideShiftLeft = useTransform(scrollYProgress, [0, 0.5], [-60, 0]);

  return (
    <div ref={ref} className="relative mx-auto mt-20 max-w-[1040px] px-2 md:mt-24">
      <motion.div style={reduceMotion ? undefined : { scale }} className="a-gpu relative">
        <motion.div
          style={reduceMotion ? undefined : { x: sideShift }}
          className="a-gpu absolute -right-2 top-10 hidden w-[46%] opacity-70 md:block"
        >
          <BrowserFrame src="/shots/healthcare-bi-admin.jpg" alt="VitalView enterprise platform" url="vitalview" />
        </motion.div>
        <motion.div
          style={reduceMotion ? undefined : { x: sideShiftLeft }}
          className="a-gpu absolute -left-2 top-10 hidden w-[46%] opacity-70 md:block"
        >
          <BrowserFrame src="/shots/stripe-crm-dashboard.jpg" alt="Helix revenue dashboard" url="helix" />
        </motion.div>
        <div className="relative mx-auto w-full md:w-[72%]">
          <BrowserFrame
            src="/shots/aria-frontdesk.jpg"
            alt="Aria, the AI front desk for clinics"
            url="aria-frontdesk.vercel.app"
            eager
          />
        </div>
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-10 h-40 bg-gradient-to-b from-transparent to-black"
      />
    </div>
  );
};

const Hero = () => (
  <section className="relative overflow-hidden pt-36 pb-10 md:pt-44">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(41,151,255,0.18),transparent)] blur-2xl"
    />
    <motion.div initial="hidden" animate="show" className="a-shell relative text-center">
      <motion.div variants={intro} className="mb-7 flex justify-center">
        <LiveStatus />
      </motion.div>
      <motion.p variants={intro} custom={0.04} className="a-eyebrow">
        Chaitanya Khurana · Technical Product Manager
      </motion.p>
      <motion.h1 variants={intro} custom={0.08} className="a-display mx-auto mt-5 max-w-[14ch]">
        Idea to launch. <span className="a-grad a-grad-live">Every layer.</span>
      </motion.h1>
      <motion.p variants={intro} custom={0.16} className="a-lede mx-auto mt-7 max-w-[34ch] md:max-w-[40ch]">
        I design, build and ship AI products — voice agents, fintech models, data platforms and the apps
        around them. Live, used and measured.
      </motion.p>
      <motion.div variants={intro} custom={0.24} className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
        <a href="#work" className="a-btn">See the work</a>
        <a href="#projects" className="a-btn a-btn-ghost">All {portfolioData.projects.length} projects</a>
        <a href="#studio" className="a-link">
          Hire me <span aria-hidden="true">›</span>
        </a>
      </motion.div>
      <motion.a
        variants={intro}
        custom={0.32}
        href="#studio"
        className="mx-auto mt-8 flex max-w-[34ch] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-[var(--a-muted)] no-underline transition hover:text-white sm:max-w-none"
      >
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">CubicTech</span>
        <span>
          My studio. Websites, web apps &amp; AI for businesses <span aria-hidden="true">›</span>
        </span>
      </motion.a>
    </motion.div>
    <HeroStack />
  </section>
);

export default Hero;
