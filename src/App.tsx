import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import About from './components/About';
import Achievements from './components/Achievements';
import BackToTopButton from './components/BackToTopButton';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import LoadingScreen from './components/LoadingScreen';
import Projects from './components/Projects';
import ScrollProgress from './components/ScrollProgress';
import Skills from './components/Skills';
import { initLenis, subscribeToLenisScroll } from './hooks/useLenis';
import { refreshScrollTriggerOnLenis } from './lib/gsap';

function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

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

  useEffect(() => {
    // Wait for LoadingScreen: 12 chars × 45ms stagger, 420ms each → ~915ms; bar ~850ms. Exit after content completes.
    const timer = window.setTimeout(() => {
      setShowLoader(false);
    }, 1000);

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
      <CustomCursor />
      <Header />
      <AnimatePresence mode="wait">
        {showLoader ? <LoadingScreen key="loading" /> : null}
      </AnimatePresence>
      <main id="main-content" className="relative overflow-x-clip">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTopButton show={showBackToTop} />
    </div>
  );
}

export default App;
