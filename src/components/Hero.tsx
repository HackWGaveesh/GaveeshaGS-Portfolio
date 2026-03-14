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
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useTheme } from '../context/ThemeContext';
import CountUpValue from './CountUpValue';
import MagneticButton from './MagneticButton';
import ModalShell from './ModalShell';
import TypewriterText from './TypewriterText';

const rolePhrases = ['Data Science & AI', 'ML Engineer', 'AI Builder', 'Full-Stack ML'];

const spotlightStats = [
  { value: 10430, suffix: '+', label: 'Teams Beaten' },
  { value: 3, suffix: '+', label: 'Internships' },
  { value: 9, suffix: '+', label: 'Projects' },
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
  const [showAchievement, setShowAchievement] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const badgeButtonRef = useRef<HTMLButtonElement | null>(null);
  const desktopPopoverRef = useFocusTrap<HTMLDivElement>(showAchievement && !isMobile);
  const mobileDrawerRef = useFocusTrap<HTMLDivElement>(showAchievement && isMobile);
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
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('openProject', {
          detail: 'MSP Intelligence Network Prototype',
        }),
      );
    }, 650);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-8"
    >
      <div className="aurora-layer opacity-95" />
      <motion.div
        className="absolute inset-y-[10%] left-[-18%] hidden w-[32rem] rounded-full bg-accent/30 blur-3xl lg:block"
        animate={reduceMotion ? undefined : { x: [0, 40, -20, 0], y: [0, -20, 20, 0] }}
        transition={reduceMotion ? undefined : { duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-[-16%] top-[8%] hidden h-[24rem] w-[24rem] rounded-full bg-accent-secondary/20 blur-3xl lg:block"
        animate={reduceMotion ? undefined : { x: [0, -30, 25, 0], y: [0, 20, -25, 0] }}
        transition={reduceMotion ? undefined : { duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="section-inner grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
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
              <Sparkles size={14} />
              <span>Precision Futurism</span>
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
              <span className="relative z-10">Global Runner-Up · SuperHack 2025</span>
            </motion.button>
          </motion.div>

          <motion.div
            className="mt-8 space-y-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.12 } },
            }}
          >
            <motion.h1
              className="max-w-4xl text-balance text-5xl font-extrabold leading-[0.95] tracking-tight text-foreground sm:text-6xl xl:text-7xl"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.9, ease: 'easeOut' } },
              }}
            >
              {'Gaveesha G S'.split(' ').map((word, wordIndex) => (
                <span key={word} className="mr-4 inline-flex overflow-hidden">
                  {word.split('').map((character, index) => (
                    <motion.span
                      key={`${word}-${character}-${index}`}
                      className={wordIndex === 1 ? 'headline-gradient' : undefined}
                      variants={{
                        hidden: { opacity: 0, y: reduceMotion ? 0 : 36 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: reduceMotion ? 0 : 0.7,
                            ease: 'easeOut',
                            delay: reduceMotion ? 0 : wordIndex * 0.08 + index * 0.03,
                          },
                        },
                      }}
                    >
                      {character}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.h1>

            <motion.div
              className="flex flex-wrap items-center gap-3 text-lg sm:text-xl"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.65 } },
              }}
            >
              <span className="font-medium text-muted">Building at the edge of</span>
              <TypewriterText items={rolePhrases} />
            </motion.div>

            <motion.p
              className="max-w-2xl text-lg leading-8 text-muted sm:text-xl"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.65 } },
              }}
            >
              Global Runner-Up at SuperHack 2025 ($100K prize pool, 10,430+ teams). Final-year
              Data Science student building production AI systems at Hitachi Energy and Tata Trent.
              I specialize in multi-agent platforms and real-time NLP pipelines.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted"
              variants={{
                hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
                visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.55 } },
              }}
            >
              <a href="mailto:gaveeshags2004@gmail.com" className="inline-flex items-center gap-2 transition hover:text-foreground">
                <Mail size={16} />
                <span>gaveeshags2004@gmail.com</span>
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
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.35 }}
          >
            <MagneticButton
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-7 py-4 text-sm font-semibold text-white shadow-glow"
            >
              <span>Start a conversation</span>
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              type="button"
              onClick={openProject}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/80 px-7 py-4 text-sm font-semibold text-foreground shadow-soft backdrop-blur-xl"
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
            className="mt-12 grid gap-4 sm:grid-cols-3"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.45 }}
          >
            {spotlightStats.map((stat) => (
              <div key={stat.label} className="panel glass-outline overflow-hidden px-5 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{stat.label}</p>
                <p className="mt-3 text-3xl font-bold text-foreground">
                  <CountUpValue value={stat.value} suffix={stat.suffix} />
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative z-10 flex justify-center lg:justify-end"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : 0.2 }}
        >
          <div className="relative">
            <motion.div
              className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-accent/35 via-accent-soft/18 to-accent-secondary/18 blur-3xl"
              animate={reduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
              transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="glass-outline panel relative overflow-hidden rounded-[2rem] p-4">
              <motion.div
                className="absolute inset-0 rounded-[1.8rem] bg-gradient-to-br from-accent via-accent-soft to-accent-secondary opacity-60"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={reduceMotion ? undefined : { duration: 18, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: 'center center' }}
              />
              <div className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-bg-elevated">
                <img
                  src="/Gaveesh_Photo.jpg"
                  alt="Portrait of Gaveesha G S"
                  className="h-[26rem] w-[20rem] object-cover sm:h-[31rem] sm:w-[23rem]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg via-bg/45 to-transparent p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-soft">Final-Year Builder</p>
                  <p className="mt-2 text-lg font-semibold text-white">Data Science student shipping real AI systems</p>
                </div>
              </div>
            </div>

            <motion.div
              className={`absolute -right-5 top-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-border/70 bg-surface/88 text-foreground shadow-glow backdrop-blur-xl ${isDark ? '' : 'shadow-soft'}`}
              style={{ y: iconOneY, rotate: iconOneRotate }}
            >
              <GraduationCap size={24} />
            </motion.div>
            <motion.div
              className="absolute -left-5 bottom-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-border/70 bg-surface/88 text-foreground shadow-soft backdrop-blur-xl"
              style={{ y: iconTwoY, rotate: iconTwoRotate }}
            >
              <Code2 size={20} />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to about section"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-border/70 bg-surface/70 p-3 text-muted shadow-soft backdrop-blur-xl transition hover:text-foreground"
        animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={reduceMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={22} />
      </motion.button>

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
                  <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">{label}</p>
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
            className="no-audio h-full max-h-[78vh] w-full rounded-[1.25rem] object-contain"
          />
        </div>
      </ModalShell>
    </section>
  );
}
