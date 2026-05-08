import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Play,
  Trophy,
} from 'lucide-react';
import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import SplitType from 'split-type';
import { useTheme } from '../context/ThemeContext';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { scrollToSection } from '../hooks/useLenis';
import { ensureGsapPlugins, gsap } from '../lib/gsap';
import CountUpValue from './CountUpValue';
import MagneticButton from './MagneticButton';
import ModalShell from './ModalShell';
import TypewriterText from './TypewriterText';

const LazyHeroBackground = lazy(() => import('./HeroBackground'));

const rolePhrases = [
  'production ML systems',
  'multi-agent AI',
  'research that publishes',
  'things that actually ship',
];

const spotlightStats = [
  { value: 3, suffix: '+', label: 'Internships' },
  { value: 9, suffix: '+', label: 'Projects built' },
  { value: 5, suffix: '', label: 'Certifications' },
];

const achievementFlow = ['10,430 teams', '476 ideas', '187 prototypes', '39 finalists', 'Runner-Up'];

function useMobileBreakpoint() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  return isMobile;
}

export default function Hero() {
  const { isDark } = useTheme();
  const reduceMotion = useReducedMotion();
  const isMobile = useMobileBreakpoint();
  const showDesktopScene = useMediaQuery('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
  const [showAchievement, setShowAchievement] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [canRenderScene, setCanRenderScene] = useState(false);
  const badgeButtonRef = useRef<HTMLButtonElement | null>(null);
  const desktopPopoverRef = useFocusTrap<HTMLDivElement>(showAchievement && !isMobile);
  const mobileDrawerRef = useFocusTrap<HTMLDivElement>(showAchievement && isMobile);
  const heroPrimaryRef = useRef<HTMLSpanElement | null>(null);
  const heroSecondaryStrokeRef = useRef<HTMLSpanElement | null>(null);
  const heroSecondaryFillRef = useRef<HTMLSpanElement | null>(null);
  const floatSignal = useMotionValue(0);
  const iconOneY = useSpring(useTransform(floatSignal, [-1, 1], [-14, 12]), { stiffness: 120, damping: 18 });
  const iconTwoY = useSpring(useTransform(floatSignal, [-1, 1], [10, -16]), { stiffness: 120, damping: 18 });
  const iconOneRotate = useTransform(floatSignal, [-1, 1], [-4, 5]);
  const iconTwoRotate = useTransform(floatSignal, [-1, 1], [5, -5]);

  useBodyScrollLock(showAchievement && isMobile);

  useAnimationFrame((time) => {
    if (!reduceMotion) {
      floatSignal.set(Math.sin(time / 900));
    }
  });

  useEffect(() => {
    if (!showDesktopScene || reduceMotion) {
      setCanRenderScene(false);
      return;
    }

    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    const cores = navigator.hardwareConcurrency ?? 4;
    const canvas = document.createElement('canvas');
    const supportsWebGl = Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'),
    );

    setCanRenderScene(supportsWebGl && memory >= 4 && cores >= 4);
  }, [reduceMotion, showDesktopScene]);

  useLayoutEffect(() => {
    const primary = heroPrimaryRef.current;
    const secondaryStroke = heroSecondaryStrokeRef.current;
    const secondaryFill = heroSecondaryFillRef.current;

    if (!primary || !secondaryStroke || !secondaryFill) {
      return undefined;
    }

    ensureGsapPlugins();

    if (reduceMotion) {
      gsap.set([primary, secondaryStroke, secondaryFill], { clearProps: 'all', opacity: 1 });
      return undefined;
    }

    const primarySplit = new SplitType(primary, { types: 'chars', tagName: 'span' });
    const secondarySplit = new SplitType(secondaryStroke, { types: 'chars', tagName: 'span' });
    const primaryChars = primarySplit.chars ?? [];
    const secondaryChars = secondarySplit.chars ?? [];

    gsap.set(primary, { perspective: 1100 });
    gsap.set(secondaryStroke, { perspective: 1100 });
    gsap.set(primaryChars, {
      opacity: 0,
      y: (_index: number) => (_index % 2 === 0 ? -74 : 66),
      rotateX: (_index: number) => (_index % 2 === 0 ? -58 : 58),
      rotateZ: (_index: number) => (_index % 3 === 0 ? -9 : 7),
      transformOrigin: '50% 100%',
    });
    gsap.set(secondaryChars, {
      opacity: 0,
      y: 78,
      rotateX: -70,
      transformOrigin: '50% 100%',
    });
    gsap.set(secondaryFill, { clipPath: 'inset(0 100% 0 0)' });

    const timeline = gsap.timeline({ delay: 0.16 });
    timeline
      .to(primaryChars, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateZ: 0,
        duration: 0.95,
        stagger: 0.05,
        ease: 'back.out(1.45)',
      })
      .to(
        secondaryChars,
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.78,
          stagger: 0.06,
          ease: 'back.out(1.85)',
        },
        '-=0.38',
      )
      .to(
        secondaryFill,
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.6,
          ease: 'power3.out',
        },
        '-=0.28',
      );

    return () => {
      timeline.kill();
      primarySplit.revert();
      secondarySplit.revert();
      gsap.set([primary, secondaryStroke, secondaryFill], { clearProps: 'all' });
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!showAchievement) {
      return undefined;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowAchievement(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !isMobile &&
        desktopPopoverRef.current &&
        !desktopPopoverRef.current.contains(target) &&
        !badgeButtonRef.current?.contains(target)
      ) {
        setShowAchievement(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [desktopPopoverRef, isMobile, showAchievement]);

  const openProject = () => {
    setShowAchievement(false);
    scrollToSection('projects');
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('openProject', {
          detail: 'MSP Intelligence Network Prototype',
        }),
      );
    }, 480);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-8 pt-24 sm:pt-20 sm:px-6 lg:px-8"
    >
      <div className="aurora-layer opacity-70" />
      <Suspense fallback={null}>
        {showDesktopScene && canRenderScene && !reduceMotion ? (
          <LazyHeroBackground isDark={isDark} />
        ) : null}
      </Suspense>
      <div className="section-inner grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative z-10">
          <motion.div
            className="inline-flex flex-wrap items-center gap-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.08 } },
            }}
          >
            <motion.span
              className="eyebrow"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.45 } },
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              <span>Available {'\u00b7'} Jun 2026 {'\u00b7'} Bangalore</span>
            </motion.span>

            <motion.button
              ref={badgeButtonRef}
              type="button"
              onClick={() => setShowAchievement((currentValue) => !currentValue)}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-warning/50 bg-warning/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-warning"
              aria-expanded={showAchievement}
              aria-haspopup="dialog"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 12 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.45 } },
              }}
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              <Trophy size={14} className="relative z-10" />
              <span className="relative z-10">Global Runner-Up | SuperHack 2025</span>
            </motion.button>
          </motion.div>

          <motion.div
            className="mt-6 space-y-5"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.12 } },
            }}
          >
            <h1 className="max-w-4xl text-balance text-5xl font-extrabold leading-[0.95] tracking-[-0.02em] text-foreground sm:text-6xl md:text-7xl xl:text-[5.75rem]">
              <span ref={heroPrimaryRef} className="inline-block pr-3 sm:pr-4">
                Gaveesha
              </span>
              <span className="relative inline-flex align-baseline">
                <span ref={heroSecondaryStrokeRef} className="hero-name-stroke inline-block">
                  G S
                </span>
                <span
                  ref={heroSecondaryFillRef}
                  className="hero-name-fill pointer-events-none absolute inset-0 inline-block"
                >
                  G S
                </span>
              </span>
            </h1>

            <motion.div
              className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl sm:text-2xl"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.65 } },
              }}
            >
              <span className="font-display italic font-light text-foreground/85 text-[1.6em] leading-none tracking-[-0.02em]">
                I build
              </span>
              <span className="relative top-[-0.05em]">
                <TypewriterText items={rolePhrases} />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 18"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full text-accent"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M2 11 C 30 4, 70 14, 108 8 S 178 4, 218 12"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={reduceMotion ? undefined : { pathLength: 1, opacity: 0.85 }}
                    transition={reduceMotion ? undefined : { duration: 1.4, delay: 1.6, ease: 'easeInOut' }}
                  />
                </svg>
              </span>
            </motion.div>

            <motion.p
              className="max-w-2xl text-lg leading-8 text-muted sm:text-xl"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.65 } },
              }}
            >
              I&apos;ve shipped anomaly detection at Tata Trent, NLP automation at Hitachi Energy,
              and published research in multi-modal learning {'\u2014'} all while finishing a Data
              Science degree. My team also placed second at SuperHack 2025, beating 10,430+ teams
              globally. I&apos;m graduating June 2026 and actively looking for what&apos;s next.
            </motion.p>

            <motion.div
              className="hidden flex-col gap-2 text-sm text-muted sm:flex sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.55 } },
              }}
            >
              <a href="mailto:gaveeshags2004@gmail.com" className="inline-flex min-w-0 items-center gap-2 transition hover:text-foreground">
                <Mail size={16} className="shrink-0" />
                <span className="truncate">gaveeshags2004@gmail.com</span>
              </a>
              <a href="tel:+918431672149" className="inline-flex items-center gap-2 transition hover:text-foreground">
                <Phone size={16} />
                <span>+91 8431672149</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} />
                <span>Bangalore, Karnataka</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.35 }}
          >
            <MagneticButton
              as="button"
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-5 py-3 text-sm font-semibold text-white shadow-glow sm:px-7 sm:py-4"
            >
              <span>Start a conversation</span>
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              as="button"
              type="button"
              onClick={openProject}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/80 px-5 py-3 text-sm font-semibold text-foreground shadow-soft backdrop-blur-xl sm:px-7 sm:py-4"
            >
              <span>View featured project</span>
              <ExternalLink size={16} />
            </MagneticButton>
            <a
              href="https://www.linkedin.com/in/gaveeshags/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/70 bg-surface/80 text-muted transition hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/HackWGaveesh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/70 bg-surface/80 text-muted transition hover:text-foreground"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
          </motion.div>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-5 border-t border-border/50 pt-5"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.5 }}
          >
            {spotlightStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex items-baseline gap-2 ${index !== 0 ? 'border-l border-border/50 pl-6' : ''}`}
              >
                <span className="text-2xl font-bold text-foreground">
                  <CountUpValue value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="order-first relative z-10 flex justify-center lg:order-last lg:justify-end"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : 0.2 }}
        >
          <div className="group relative mx-auto max-w-[22rem] lg:mx-0 lg:max-w-none">
            <div
              className="absolute -inset-12 rounded-full bg-accent/15 blur-[90px] motion-safe:animate-[pulse_7s_ease-in-out_infinite]"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.85rem] border border-border-strong/60 shadow-panel">
              <picture>
                <source srcSet="/Gaveesh_Photo.avif" type="image/avif" />
                <source srcSet="/Gaveesh_Photo.webp" type="image/webp" />
                <img
                  src="/Gaveesh_Photo.jpg"
                  alt="Portrait of Gaveesha G S"
                  width={288}
                  height={384}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className={`h-[24rem] w-[18rem] object-cover transition duration-700 ${
                    isDark ? 'saturate-[0.92]' : 'saturate-100'
                  } group-hover:saturate-100 sm:h-[28rem] sm:w-[21rem]`}
                />
              </picture>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-5 pb-5 pt-12">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-accent-soft">
                  SuperHack 2025 {'\u00b7'} Runner-Up
                </p>
                <p className="mt-1.5 font-display italic text-lg leading-tight text-white">
                  Building AI that actually ships.
                </p>
              </div>
            </div>

            <motion.div
              className={`absolute -right-5 top-10 hidden items-center gap-2 rounded-full border border-border/70 bg-surface/82 px-4 py-3 text-sm font-semibold text-foreground shadow-glow backdrop-blur-xl sm:inline-flex ${isDark ? '' : 'shadow-soft'}`}
              style={{ y: iconOneY, rotate: iconOneRotate }}
            >
              <GraduationCap size={18} />
              <span>Research</span>
            </motion.div>
            <motion.div
              className="absolute -left-5 bottom-20 hidden items-center gap-2 rounded-full border border-border/70 bg-surface/82 px-4 py-3 text-sm font-semibold text-foreground shadow-soft backdrop-blur-xl sm:inline-flex"
              style={{ y: iconTwoY, rotate: iconTwoRotate }}
            >
              <Code2 size={17} />
              <span>Builder</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to about section"
        onClick={() => scrollToSection('about')}
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border/70 bg-surface/70 p-3 text-muted shadow-soft backdrop-blur-xl transition hover:text-foreground"
        animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={reduceMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={22} />
      </motion.button>

      <div aria-hidden="true" className="section-bridge text-bg-elevated">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 24L80 34.7C160 45 320 67 480 72C640 77 800 67 960 53.3C1120 40 1280 24 1360 16L1440 8V120H1360C1280 120 1120 120 960 120C800 120 640 120 480 120C320 120 160 120 80 120H0Z" />
        </svg>
      </div>

      <AnimatePresence>
        {showAchievement && !isMobile ? (
          <motion.div
            ref={desktopPopoverRef}
            role="dialog"
            aria-modal="true"
            aria-label="SuperHack 2025 achievement details"
            className="absolute left-4 top-36 z-30 hidden w-[min(30rem,calc(100%-2rem))] rounded-[1.8rem] border border-warning/30 bg-surface/92 p-6 shadow-glow backdrop-blur-2xl sm:block lg:left-[max(2rem,calc((100vw-80rem)/2+1rem))]"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-warning to-accent-soft text-white shadow-soft">
                <Trophy size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-warning">SuperHack 2025</p>
                <h2 className="mt-1 text-lg font-bold text-foreground">Global Runner-Up</h2>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                ['Global Rank', '2nd'],
                ['Teams', '10,430+'],
                ['Prize Pool', '$100K'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-border/60 bg-surface-strong/75 p-3 text-center">
                  <p className="text-lg font-bold text-foreground">{value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-border/60 bg-bg/45 p-4">
              <p className="text-sm leading-7 text-muted">
                MSP Intelligence Network Prototype: 10 AI agents for threat intelligence, growth signals,
                and proactive MSP operations built with SuperOps and AWS.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {achievementFlow.map((step) => (
                <span key={step} className="mono-chip border-warning/25 bg-warning/10 text-warning">
                  {step}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                autoFocus
                type="button"
                onClick={openProject}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-5 py-3 text-sm font-semibold text-white shadow-soft"
              >
                <ExternalLink size={14} />
                <span>View full project</span>
              </button>
              <button
                type="button"
                onClick={() => setShowVideo(true)}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/80 px-5 py-3 text-sm font-semibold text-foreground"
              >
                <Play size={14} />
                <span>Watch demo</span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showAchievement && isMobile ? (
          <>
            <motion.button
              type="button"
              className="fixed inset-0 z-[95] bg-black/50"
              aria-label="Close achievement details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAchievement(false)}
            />
            <motion.div
              ref={mobileDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="SuperHack 2025 achievement details"
              className="fixed inset-x-0 bottom-0 z-[96] rounded-t-[2rem] border border-border/70 bg-surface/96 p-6 shadow-glow backdrop-blur-2xl"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: 'easeOut' }}
            >
              <div className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-border" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-warning">SuperHack 2025</p>
              <h2 className="mt-2 text-2xl font-bold text-foreground">Global Runner-Up</h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                {'10,430 teams -> 476 ideas -> 187 prototypes -> 39 finalists -> Runner-Up.'}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <button
                  autoFocus
                  type="button"
                  onClick={openProject}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-5 py-3 text-sm font-semibold text-white shadow-soft"
                >
                  <ExternalLink size={14} />
                  <span>View full project</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border/70 bg-surface/80 px-5 py-3 text-sm font-semibold text-foreground"
                >
                  <Play size={14} />
                  <span>Watch demo</span>
                </button>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>

      <ModalShell
        open={showVideo}
        onClose={() => setShowVideo(false)}
        labelledBy="hero-demo-video"
        panelClassName="max-w-5xl bg-black"
        closeLabel="Close demo video"
      >
        <div className="bg-black p-4 pt-14">
          <h2 id="hero-demo-video" className="sr-only">
            MSP Intelligence Network demo video
          </h2>
          <video
            src="/Projects/MSP Intelligence Network Prototype Demo.mp4"
            controls
            autoPlay
            muted
            playsInline
            preload="metadata"
            className="no-audio h-full max-h-[78vh] w-full rounded-[1.25rem] object-contain"
          />
        </div>
      </ModalShell>
    </section>
  );
}


