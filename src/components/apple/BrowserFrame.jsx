import { useCallback, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * A minimal browser window around a product screenshot. The image fades in once
 * it has decoded, so screenshots never paint in visible strips. Unless `still`,
 * the window wipes open from an inset as it enters, and the screenshot drifts
 * gently inside its frame while the page scrolls.
 */
const BrowserFrame = ({ src, alt, url, className = '', eager = false, still = false }) => {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const cinematic = !still && !reduceMotion;
  const inView = useInView(frameRef, { once: true, margin: '-12% 0px' });
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  // Cached images can finish before React attaches onLoad, so check on mount too.
  const imgRef = useCallback((img) => {
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  const wipe = cinematic ? `a-wipe${inView ? ' is-in' : ''}` : '';

  return (
    <div ref={frameRef} className={`a-browser ${wipe} ${className}`}>
      <div className="a-browser-bar" aria-hidden="true">
        <span className="a-browser-dot bg-[#ff5f57]" />
        <span className="a-browser-dot bg-[#febc2e]" />
        <span className="a-browser-dot bg-[#28c840]" />
        <span className="a-browser-url">{url}</span>
      </div>
      <div className="a-browser-media">
        <motion.div style={cinematic ? { y: drift, scale: 1.09 } : undefined} className={cinematic ? 'a-gpu' : undefined}>
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            width="1440"
            height="900"
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={eager ? 'high' : undefined}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className={loaded ? 'is-loaded' : undefined}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default BrowserFrame;
