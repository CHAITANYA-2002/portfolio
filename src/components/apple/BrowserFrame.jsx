import { useCallback, useState } from 'react';

// A minimal browser window around a product screenshot. The image fades in once it
// has decoded, so screenshots never paint in visible strips while you scroll.
const BrowserFrame = ({ src, alt, url, className = '', eager = false }) => {
  const [loaded, setLoaded] = useState(false);

  // Cached images can finish before React attaches onLoad, so check on mount too.
  const imgRef = useCallback((img) => {
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className={`a-browser ${className}`}>
      <div className="a-browser-bar" aria-hidden="true">
        <span className="a-browser-dot bg-[#ff5f57]" />
        <span className="a-browser-dot bg-[#febc2e]" />
        <span className="a-browser-dot bg-[#28c840]" />
        <span className="a-browser-url">{url}</span>
      </div>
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
    </div>
  );
};

export default BrowserFrame;
