import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const Row = ({ words, progress, reverse }) => {
  const x = useTransform(progress, [0, 1], reverse ? ['-32%', '0%'] : ['0%', '-32%']);
  const items = [...words, ...words];

  return (
    <motion.div style={{ x }} className="a-type-row a-gpu" aria-hidden="true">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className={index % 2 === 0 ? 'text-white' : 'a-type-dim'}>
          {item}
          <span className="a-type-dot">·</span>
        </span>
      ))}
    </motion.div>
  );
};

// Oversized type that slides in opposite directions as the page scrolls past.
const TypeRows = ({ rows, label }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <section ref={ref} className="overflow-hidden py-16 md:py-24" aria-label={label}>
      {rows.map((words, index) =>
        reduceMotion ? (
          <div key={words.join()} className="a-type-row" aria-hidden="true">
            {words.join(' · ')}
          </div>
        ) : (
          <Row key={words.join()} words={words} progress={scrollYProgress} reverse={index % 2 === 1} />
        ),
      )}
    </section>
  );
};

export default TypeRows;
