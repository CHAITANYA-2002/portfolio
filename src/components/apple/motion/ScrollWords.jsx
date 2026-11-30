import { Fragment, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const Word = ({ progress, start, end, className, children }) => {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={className}>
      {children}
    </motion.span>
  );
};

/**
 * A statement whose words light up one by one as the paragraph scrolls through
 * the viewport. Words listed in `highlight` take the gradient once lit.
 */
const ScrollWords = ({ text, highlight = [], className = '' }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = text.split(' ');

  if (reduceMotion) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((item, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 2 / words.length);
        const bare = item.replace(/[^\w’'-]/g, '');
        return (
          <Fragment key={`${item}-${index}`}>
            <Word
              progress={scrollYProgress}
              start={start}
              end={end}
              className={highlight.includes(bare) ? 'a-grad' : undefined}
            >
              {item}
            </Word>
            {index < words.length - 1 && ' '}
          </Fragment>
        );
      })}
    </p>
  );
};

export default ScrollWords;
