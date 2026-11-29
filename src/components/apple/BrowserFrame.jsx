// A minimal browser window around a product screenshot.
const BrowserFrame = ({ src, alt, url, className = '', eager = false }) => (
  <div className={`a-browser ${className}`}>
    <div className="a-browser-bar" aria-hidden="true">
      <span className="a-browser-dot bg-[#ff5f57]" />
      <span className="a-browser-dot bg-[#febc2e]" />
      <span className="a-browser-dot bg-[#28c840]" />
      <span className="a-browser-url">{url}</span>
    </div>
    <img
      src={src}
      alt={alt}
      width="1440"
      height="900"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  </div>
);

export default BrowserFrame;
