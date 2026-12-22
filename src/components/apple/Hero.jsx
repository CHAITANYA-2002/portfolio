import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import BrowserFrame from './BrowserFrame';
import LiveStatus from './LiveStatus';
import MaskedText from './motion/MaskedText';
import { EASE_OUT } from './motion/ease';
import { portfolioData } from '../../data/portfolio';

const intro = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay, ease: EASE_OUT },
  }),
};

// Three real products, stacked like a launch keynote slide. The stack starts
// tilted back and lies flat as it rises into view.
const HeroStack = ({ ready }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const sideShift = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const sideShiftLeft = useTransform(scrollYProgress, [0, 1], [-90, 0]);

  return (
    <motion.div
      ref={ref}
      className="relative mx-auto mt-20 max-w-[1040px] px-2 md:mt-24"
      style={{ perspective: 1400 }}
      initial={reduceMotion ? false : { opacity: 0, y: 80 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1.3, delay: 0.35, ease: EASE_OUT }}
    >
      <motion.div
        style={reduceMotion ? undefined : { rotateX, scale, transformOrigin: '50% 100%' }}
        className="a-gpu relative"
      >
        <motion.div
          style={reduceMotion ? undefined : { x: sideShift }}
          className="a-gpu absolute -right-2 top-10 hidden w-[46%] opacity-70 md:block"
        >
          <BrowserFrame src="/shots/healthcare-bi-admin.jpg" alt="VitalView enterprise platform" url="vitalview" still />
        </motion.div>
        <motion.div
          style={reduceMotion ? undefined : { x: sideShiftLeft }}
          className="a-gpu absolute -left-2 top-10 hidden w-[46%] opacity-70 md:block"
        >
          <BrowserFrame src="/shots/stripe-crm-dashboard.jpg" alt="Helix revenue dashboard" url="helix" still />
        </motion.div>
        <div className="relative mx-auto w-full md:w-[72%]">
          <BrowserFrame
            src="/shots/aria-frontdesk.jpg"
            alt="Aria, the AI front desk for clinics"
            url="aria-frontdesk.vercel.app"
            eager
            still
          />
        </div>
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-10 h-40 bg-gradient-to-b from-transparent to-black"
      />
    </motion.div>
  );
};

const Hero = ({ ready = true }) => {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  // The copy lifts away and dims as the product stack takes over the screen.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.08]);
  const copyY = useTransform(scrollYProgress, [0, 0.45], [0, -90]);
  const copyScale = useTransform(scrollYProgress, [0, 0.45], [1, 0.94]);
  const glowScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.5]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-36 pb-10 md:pt-44">
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { scale: glowScale }}
        className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(41,151,255,0.18),transparent)] blur-2xl"
      />
      <motion.div
        style={reduceMotion ? undefined : { opacity: copyOpacity, y: copyY, scale: copyScale }}
        className="a-gpu relative"
      >
        <motion.div initial={reduceMotion ? false : 'hidden'} animate={ready ? 'show' : 'hidden'} className="a-shell text-center">
          <motion.div variants={intro} className="mb-7 flex justify-center">
            <LiveStatus />
          </motion.div>
          <motion.p variants={intro} custom={0.04} className="a-eyebrow">
            Chaitanya Khurana · Technical Product Manager
          </motion.p>
          <MaskedText
            as="h1"
            play={ready}
            delay={0.1}
            stagger={0.08}
            className="a-display mx-auto mt-5 max-w-[14ch]"
            parts={[
              { text: 'Idea to launch.' },
              { text: 'Every layer.', className: 'a-grad a-grad-live', keep: true },
            ]}
          />
          <motion.p variants={intro} custom={0.42} className="a-lede mx-auto mt-7 max-w-[34ch] md:max-w-[40ch]">
            I design, build and ship AI products — voice agents, fintech models, data platforms and the apps
            around them. Live, used and measured.
          </motion.p>
          <motion.div variants={intro} custom={0.52} className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a href="#work" className="a-btn">See the work</a>
            <a href="#projects" className="a-btn a-btn-ghost">All {portfolioData.projects.length} projects</a>
            <a href="#contact" className="a-link">
              Get in touch <span aria-hidden="true">›</span>
            </a>
          </motion.div>
          <motion.a
            variants={intro}
            custom={0.6}
            href="#studio"
            className="mx-auto mt-8 flex max-w-[34ch] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-[var(--a-muted)] no-underline transition hover:text-white sm:max-w-none"
          >
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">CubicTech</span>
            <span>
              My studio. Websites, web apps &amp; AI for businesses <span aria-hidden="true">›</span>
            </span>
          </motion.a>
        </motion.div>
      </motion.div>
      <HeroStack ready={ready} />
    </section>
  );
};

export default Hero;
