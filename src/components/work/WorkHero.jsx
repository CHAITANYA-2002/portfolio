import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import BrowserFrame from '../apple/BrowserFrame';
import MaskedText from '../apple/motion/MaskedText';
import { EASE_OUT } from '../apple/motion/ease';
import { Poster } from '../apple/ProjectPanel';
import ProjectLinks from './ProjectLinks';

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE_OUT },
});

// The product lies tilted back, then settles flat as it scrolls into view.
const HeroShot = ({ project, meta }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);

  return (
    <motion.div
      ref={ref}
      className="relative mx-auto mt-16 max-w-[1040px] px-2 md:mt-20"
      style={{ perspective: 1400 }}
      {...(reduceMotion ? {} : rise(0.45))}
    >
      <motion.div style={reduceMotion ? undefined : { rotateX, scale, transformOrigin: '50% 100%' }} className="a-gpu">
        {meta.image ? (
          <BrowserFrame src={meta.image} alt={`${project.title} live screen`} url={meta.urlLabel} eager still />
        ) : (
          <Poster project={project} accent={meta.accent} />
        )}
      </motion.div>
    </motion.div>
  );
};

const WorkHero = ({ project, meta, index }) => {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.3]);
  const copyY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);
  const [name, subtitle] = project.title.split(' — ');
  const motionProps = (delay) => (reduceMotion ? {} : rise(delay));

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-32 pb-6 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-2xl"
        style={{ background: `radial-gradient(closest-side, ${meta.accent}33, transparent)` }}
      />
      <motion.div style={reduceMotion ? undefined : { opacity: copyOpacity, y: copyY }} className="a-gpu relative">
        <div className="a-shell text-center">
          <motion.div {...motionProps(0)} className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <Link to="/#projects" className="a-mono a-tap no-underline transition hover:text-white">
              ‹ All projects
            </Link>
            <span className="a-mono" style={{ color: meta.accent }}>
              Project {String(index + 1).padStart(2, '0')}
            </span>
            {meta.tags.map((tag) => (
              <span key={tag} className="a-chip px-2.5 py-0.5 text-[12px]">{tag}</span>
            ))}
            {project.confidential && <span className="a-chip px-2.5 py-0.5 text-[12px] text-white">🔒 Under NDA</span>}
          </motion.div>
          <motion.p {...motionProps(0.05)} className="a-eyebrow mt-6">
            {name}
            {subtitle ? ` · ${subtitle}` : ''}
          </motion.p>
          <MaskedText
            as="h1"
            play
            delay={0.1}
            stagger={0.07}
            className="a-display mx-auto mt-4 max-w-[16ch]"
            parts={[{ text: project.outcome }]}
          />
          <motion.p {...motionProps(0.4)} className="a-lede mx-auto mt-7 max-w-[40ch]">
            {project.problem}
          </motion.p>
          <motion.div {...motionProps(0.5)} className="mt-10">
            <ProjectLinks project={project} />
          </motion.div>
        </div>
      </motion.div>
      <HeroShot project={project} meta={meta} />
    </section>
  );
};

export default WorkHero;
