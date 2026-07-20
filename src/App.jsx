import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import SEO from "./components/SEO";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";

import "./styles/globals.css";

// Everything but the landing page is split out — the first paint only needs Home.
const WorkIndex = lazy(() => import("./pages/WorkIndex"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const Contact = lazy(() => import("./pages/Contact"));
const Experiments = lazy(() => import("./pages/Experiments"));
const NotFound = lazy(() => import("./pages/NotFound"));

/**
 * Route changes jump to the top; in-page hashes scroll smoothly. Waits a frame
 * so the target exists after a route swap.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <ErrorBoundary>
      <SEO />
      <ScrollManager />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="grain relative min-h-screen">
        <Nav />
        <main id="main" tabIndex={-1}>
          {/* Keying on pathname restarts the CSS enter animation on each
                route — the same effect AnimatePresence gave, without pulling
                an animation library into the critical path. */}
          <div key={location.pathname} className="anim-page">
            <Suspense fallback={<div className="min-h-[70svh]" />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/work" element={<WorkIndex />} />
                <Route path="/work/:id" element={<CaseStudy />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/experiments" element={<Experiments />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
