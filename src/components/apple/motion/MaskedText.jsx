import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from './ease';

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const word = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 1.15, ease: EASE_OUT } },
};

// Splits parts into masked units. A part marked `keep` stays one unit, so gradient
// text paints as a single run instead of restarting on every word.
const toUnits = (parts) =>
  parts.flatMap((part) =>
    part.keep
      ? [{ text: part.text, className: part.className }]
      : part.text
          .split(' ')
          .filter(Boolean)
          .map((text) => ({ text, className: part.className })),
  );

/**
 * A headline whose words slide up through a mask, Apple-keynote style.
 * `play` undefined: plays when scrolled into view. `play` boolean: plays when true.
 */
const MaskedText = ({ as = 'h2', parts, className = '', play, delay = 0, stagger = 0.06 }) => {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as] ?? motion.h2;
  const label = parts.map((part) => part.text).join(' ');
  const units = toUnits(parts);

  const trigger =
    play === undefined
      ? { whileInView: 'show', viewport: { once: true, margin: '-8% 0px' } }
      : { animate: play ? 'show' : 'hidden' };

  return (
    <Tag
      className={className}
      aria-label={label}
      variants={container(stagger, delay)}
      initial={reduceMotion ? false : 'hidden'}
      {...(reduceMotion ? {} : trigger)}
    >
      {units.map((unit, index) => (
        <Fragment key={`${unit.text}-${index}`}>
          <span aria-hidden="true" className="a-mask-word">
            <motion.span variants={reduceMotion ? undefined : word} className={`inline-block ${unit.className ?? ''}`}>
              {unit.text}
            </motion.span>
          </span>
          {index < units.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  );
};

export default MaskedText;
