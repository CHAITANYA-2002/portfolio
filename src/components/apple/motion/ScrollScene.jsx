import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// A rounded, inset panel that widens to full bleed as it enters.
const Curtain = ({ as, className, children, ...rest }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.2'] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(0% 4% 0% 4% round 48px)', 'inset(0% 0% 0% 0% round 0px)'],
  );
  const Component = motion[as] ?? motion.div;

  return (
    <Component ref={ref} style={{ clipPath }} className={className} {...rest}>
      {children}
    </Component>
  );
};

// Content that grows into place, like a closing keynote slide.
const Grow = ({ as, className, children, ...rest }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.3, 1]);
  const Component = motion[as] ?? motion.div;

  return (
    <Component ref={ref} style={{ scale, opacity }} className={`a-gpu ${className}`} {...rest}>
      {children}
    </Component>
  );
};

const SCENES = { curtain: Curtain, grow: Grow };

/** Scroll-linked scene wrapper. Falls back to a plain element for reduced motion. */
const ScrollScene = ({ kind, as = 'div', className = '', children, ...rest }) => {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }
  const Scene = SCENES[kind];
  return (
    <Scene as={as} className={className} {...rest}>
      {children}
    </Scene>
  );
};

export default ScrollScene;
