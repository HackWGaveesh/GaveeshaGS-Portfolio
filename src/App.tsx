import { lazy, Suspense, useEffect, useState } from 'react';
import BackToTopButton from './components/BackToTopButton';
import Header from './components/Header';
import Hero from './components/Hero';
import ScrollProgress from './components/ScrollProgress';
import { initLenis, subscribeToLenisScroll } from './hooks/useLenis';
import { useSectionTitle } from './hooks/useSectionTitle';
import { refreshScrollTriggerOnLenis, ScrollTrigger } from './lib/gsap';

const About = lazy(() => import('./components/About'));
const Education = lazy(() => import('./components/Education'));
const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Certifications = lazy(() => import('./components/Certifications'));
const Achievements = lazy(() => import('./components/Achievements'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function LazySection({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[40vh]" aria-hidden="true" />
      }
    >
      {children}
    </Suspense>
  );
}

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useSectionTitle();

  useEffect(() => {
    const cleanup = initLenis();
    const timer = window.setTimeout(() => {
      refreshScrollTriggerOnLenis();
    }, 60);

    return () => {
      window.clearTimeout(timer);
      cleanup();
    };
  }, []);

  // Refresh ScrollTrigger once lazy sections have mounted
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToLenisScroll((state) => {
      const hero = document.getElementById('home');
      const threshold = hero ? hero.offsetHeight * 0.6 : 520;
      setShowBackToTop(state.scroll > threshold);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg text-foreground transition-[background-color,color] duration-500">
      <ScrollProgress />
      <Header />
      <main id="main-content" className="relative overflow-x-clip">
        <Hero />
        <LazySection><About /></LazySection>
        <LazySection><Education /></LazySection>
        <LazySection><Experience /></LazySection>
        <LazySection><Projects /></LazySection>
        <LazySection><Skills /></LazySection>
        <LazySection><Certifications /></LazySection>
        <LazySection><Achievements /></LazySection>
        <LazySection><Contact /></LazySection>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <BackToTopButton show={showBackToTop} />
    </div>
  );
}

export default App;
