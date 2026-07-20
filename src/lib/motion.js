/**
 * Motion constants shared between CSS and the few JS-driven interactions.
 *
 * The site deliberately has no animation library. Everything declarative is a
 * CSS transition or keyframe; the two things that genuinely need JS (magnetic
 * buttons, card tilt) use the small lerp helper below. framer-motion was
 * ~40 kB gzipped and ~470 ms of start-up work for output CSS reproduces.
 */

export const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

/**
 * Frame loop that eases a set of values toward their targets.
 * Returns a stop function. Runs only while something is still moving.
 */
export function lerpLoop(step, factor = 0.15) {
  let frame = 0;
  let running = false;

  const tick = () => {
    const moving = step(factor);
    if (moving) {
      frame = requestAnimationFrame(tick);
    } else {
      running = false;
    }
  };

  return {
    kick() {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      running = false;
    },
  };
}
