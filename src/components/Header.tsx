import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { navItems } from '../lib/navigation';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { isDark, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const drawerRef = useFocusTrap<HTMLDivElement>(isMenuOpen);
  useBodyScrollLock(isMenuOpen);

  const navOffsets = useMemo(() => navItems.map((item) => item.id), []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      setIsScrolled(window.scrollY > 18);

      for (let index = navOffsets.length - 1; index >= 0; index -= 1) {
        const section = document.getElementById(navOffsets[index]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navOffsets[index]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [navOffsets]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-3 z-[75]"
        animate={{ y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
      >
        <div className="section-inner">
          <motion.div
            className={`glass-outline relative rounded-[1.8rem] border px-4 sm:px-6 ${
              isScrolled
                ? 'border-border-strong/80 bg-surface/78 shadow-glow'
                : 'border-border/60 bg-surface/62 shadow-soft'
            }`}
            animate={{
              backdropFilter: isScrolled ? 'blur(24px)' : 'blur(18px)',
            }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            <div className={`flex items-center justify-between transition-[height] duration-300 ${isScrolled ? 'h-14' : 'h-16'}`}>
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className="group inline-flex items-center gap-3 text-left"
                aria-label="Scroll to top"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft text-sm font-bold text-white shadow-soft">
                  GS
                </span>
                <span className="hidden sm:flex flex-col">
                  <span className="text-sm font-semibold uppercase tracking-[0.25em] text-muted">Portfolio</span>
                  <span className="bg-gradient-to-r from-foreground via-accent to-accent-soft bg-clip-text text-lg font-bold text-transparent transition-all duration-300 group-hover:via-accent-soft">
                    Gaveesha G S
                  </span>
                </span>
              </button>

              <nav className="hidden xl:flex items-center gap-2 rounded-full border border-border/60 bg-bg/35 px-2 py-2 backdrop-blur">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                      activeSection === item.id ? 'text-white' : 'text-muted hover:text-foreground'
                    }`}
                  >
                    {activeSection === item.id ? (
                      <motion.span
                        layoutId="header-nav-pill"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent-soft shadow-soft"
                        transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-surface/80 text-muted transition hover:text-foreground"
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <a
                  href="/GaveeshaGS_Resume.pdf"
                  download
                  className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:translate-y-[-1px] hover:shadow-glow sm:inline-flex"
                >
                  <Download size={16} />
                  <span>Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(true)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-surface/80 text-muted transition hover:text-foreground xl:hidden"
                  aria-label="Open navigation menu"
                  aria-expanded={isMenuOpen}
                  aria-controls="mobile-nav-drawer"
                >
                  <Menu size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-[85] bg-black/55 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.aside
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="fixed bottom-0 right-0 top-0 z-[86] flex w-full max-w-sm flex-col border-l border-border/70 bg-surface/96 p-6 shadow-glow backdrop-blur-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: 'easeOut' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">Navigation</p>
                  <h2 className="mt-2 text-2xl font-bold text-foreground">Explore the work</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-surface/85 text-muted transition hover:text-foreground"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="mt-10 flex flex-1 flex-col gap-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-[1.35rem] border px-4 py-4 text-left text-base font-medium transition ${
                      activeSection === item.id
                        ? 'border-accent/50 bg-gradient-to-r from-accent to-accent-soft text-white shadow-soft'
                        : 'border-border/70 bg-surface-strong/60 text-foreground hover:border-accent/30'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="panel mt-6 space-y-4 p-5">
                <p className="text-sm leading-7 text-muted">
                  Award-winning AI, research, internships, and production-focused projects.
                </p>
                <a
                  href="/GaveeshaGS_Resume.pdf"
                  download
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-5 py-3 text-sm font-semibold text-white shadow-soft"
                >
                  <Download size={16} />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
