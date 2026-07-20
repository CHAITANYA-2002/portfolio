import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Render error:', error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div className="shell flex min-h-screen flex-col items-start justify-center py-24">
        <p className="mono-label mono-label--brass">Runtime error</p>
        <h1 className="display mt-6 max-w-[14ch] text-[var(--color-text-1)]">
          Something broke.
        </h1>
        <p className="lede mt-6">
          {error.message || 'An unexpected error occurred while rendering this page.'}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">
            Reload
          </button>
          <a href="/" className="btn btn-ghost">
            Back home
          </a>
        </div>
      </div>
    );
  }
}
