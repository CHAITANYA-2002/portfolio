import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';

import Nav from './components/Nav';
import Footer from './components/Footer';
import SEO from './components/SEO';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import { EASE } from './lib/motion';
import { useReducedMotion } from './lib/hooks';

import './styles/globals.css';

// Everything but the landing page is split out — the first paint only needs Home.
const WorkIndex = lazy(() => import('./pages/WorkIndex'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Contact = lazy(() => import('./pages/Contact'));
const Experiments = lazy(() => import('./pages/Experiments'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * Route changes jump to the top; in-page hashes scroll smoothly. Waits a frame
 * so the target exists after a route swap.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function Page({ children }) {
  const reduced = useReducedMotion();
  if (reduced) return children;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.34, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Routing() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Suspense fallback={<div className="min-h-[70svh]" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/work" element={<Page><WorkIndex /></Page>} />
          <Route path="/work/:id" element={<Page><CaseStudy /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="/experiments" element={<Page><Experiments /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <SEO />
        <ScrollManager />

        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <div className="grain relative min-h-screen">
          <Nav />
          <main id="main" tabIndex={-1}>
            <Routing />
          </main>
          <Footer />
        </div>
      </ErrorBoundary>
    </HelmetProvider>
  );
}
