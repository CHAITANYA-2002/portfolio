import { Link } from 'react-router-dom';
import { Magnetic } from '../components/ui';

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70svh] flex-col items-start justify-center py-32">
      <p className="mono-label mono-label--brass">Error 404</p>
      <h1 className="display mt-6 max-w-[14ch] text-[var(--color-text-1)]">
        That page isn&rsquo;t here.
      </h1>
      <p className="lede mt-6">
        The link may be stale, or the page moved during the redesign. The work is all still
        indexed — try the archive.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Magnetic>
          <Link to="/work" className="btn btn-primary">
            Browse case studies <span aria-hidden="true">→</span>
          </Link>
        </Magnetic>
        <Link to="/" className="btn btn-ghost">
          Back home
        </Link>
      </div>
      <p className="mono-label mt-12">
        Tip — press <kbd className="rounded border border-[var(--color-line-2)] px-1.5 py-0.5">⌘K</kbd> to
        search the site
      </p>
    </div>
  );
}
