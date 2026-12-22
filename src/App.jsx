import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import SEO from './components/SEO';
import SmoothScroll from './components/SmoothScroll';
import { lenisRef, NAV_OFFSET } from './components/smoothScrollState';

// Pages
import Home from './pages/Home';

// Secondary pages load on demand so the home page ships less JavaScript.
const Contact = lazy(() => import('./pages/Contact'));
const Experiments = lazy(() => import('./pages/Experiments'));
const Work = lazy(() => import('./pages/Work'));
const NotFound = lazy(() => import('./pages/NotFound'));

import './styles/globals.css';
import './styles/apple.css';

// Scroll to top on route change OR hash change
const ScrollManagement = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      return undefined;
    }
    const timer = setTimeout(() => {
      const element = document.getElementById(hash.slice(1));
      if (!element) return;
      if (lenis) lenis.scrollTo(element, { offset: NAV_OFFSET });
      else element.scrollIntoView({ behavior: 'smooth' });
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <div className="relative min-h-screen bg-[#0B0B0F] font-sans selection:bg-white/15 selection:text-white">
          <SEO />
          <SmoothScroll />
          <ScrollManagement />
          <Navbar />
          <main>
            <Suspense fallback={<div className="min-h-screen bg-black" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/experiments" element={<Experiments />} />
                <Route path="/work/:id" element={<Work />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
