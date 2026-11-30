import { motion, useReducedMotion } from 'framer-motion';

// Fades and lifts its children into place the first time they scroll into view.
// Pass `scale` below 1 for cards that should also grow into place.
const Reveal = ({ children, delay = 0, y = 48, scale = 1, className = '', style, as = 'div' }) => {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      style={style}
      initial={reduceMotion ? false : { opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
};

export default Reveal;
