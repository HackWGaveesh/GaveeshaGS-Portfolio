import { Award, ExternalLink, GraduationCap, MapPin, CalendarDays } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ensureGsapPlugins, gsap } from '../lib/gsap';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

const educationData = [
  {
    institution: 'Vidyashilp University',
    degree: 'B.Tech in Computer Science Engineering (Data Science)',
    duration: 'Aug 2022 - Jun 2026',
    location: 'Bangalore, Karnataka',
    grade: 'CGPA: 8.13',
    certificate: 'https://drive.google.com/file/d/1-db7voF_O1STYTijGVd-xurl8asl1Nou/view?usp=sharing',
    highlights: [
      'Specialization in Data Science and AI',
      'Strong foundation in Machine Learning algorithms',
      'Hands-on experience with Python, R, and SQL',
      'Active participation in coding competitions',
    ],
    current: true,
  },
  {
    institution: 'Jawahar Navodaya Vidyalaya',
    degree: 'XII - CBSE - Science',
    duration: 'May 2021 - Jun 2022',
    location: 'Shimoga, Karnataka',
    grade: 'Percentage: 86.8%',
    certificate: 'https://drive.google.com/file/d/1l2_nuMH4q4byB7-DaKh8-wRpNTiBBUPH/view?usp=drive_link',
    highlights: [
      'Science stream with Mathematics',
      'Strong performance in Physics and Mathematics',
      'Leadership roles in school activities',
      'Merit-based scholarship recipient',
    ],
    current: false,
  },
  {
    institution: 'Jawahar Navodaya Vidyalaya',
    degree: 'X - CBSE',
    duration: '2020 - 2021',
    location: 'Shimoga, Karnataka',
    grade: 'Percentage: 94.2%',
    certificate: 'https://drive.google.com/file/d/17niGNPM6W91Wf6-Ix6euPZ3WXCSIJHm0/view?usp=drive_link',
    highlights: [
      'Excellent academic performance',
      'Strong foundation in Science and Mathematics',
      'Active in extracurricular activities',
      'School topper in multiple subjects',
    ],
    current: false,
  },
];

export default function Education() {
  const { isDark } = useTheme();
  const reduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    ensureGsapPlugins();

    if (reduceMotion || !sectionRef.current || !lineRef.current) {
      return undefined;
    }

    const cards = cardRefs.current.filter(
      (card): card is HTMLDivElement => card instanceof HTMLDivElement,
    );

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 72%',
            scrub: true,
          },
        },
      );

      cards.forEach((card, index) => {
        const fromRight = index % 2 === 0;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: fromRight ? -72 : 72,
            rotateY: fromRight ? -15 : 15,
            transformOrigin: fromRight ? 'left center' : 'right center',
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              once: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} id="education" className="section-shell overflow-hidden bg-bg">
      <div className="section-inner">
        <SectionHeading
          icon={<GraduationCap size={14} />}
          label="Education"
          sectionNumber="02"
          title={
            <>
              CGPA 8.13. Funded by scholarships
              <span className="headline-gradient"> from age 10.</span>
            </>
          }
          description="B.Tech Computer Science (Data Science) at Vidyashilp University. Started on JNV scholarship."
        />

        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-5 top-0 h-full w-[2px] bg-[linear-gradient(180deg,rgba(126,246,255,1),rgba(98,126,255,0.72),rgba(126,246,255,0.18))] shadow-[0_0_18px_rgba(126,246,255,0.32)] md:left-1/2 md:-translate-x-1/2"
          />
          <div className="space-y-10">
            {educationData.map((item, index) => {
              const alignRight = index % 2 === 0;

              return (
                <div
                  key={`${item.institution}-${item.degree}`}
                  className={`relative grid gap-6 md:grid-cols-2 ${alignRight ? '' : 'md:[&>*:first-child]:order-2'}`}
                >
                  <div className={`hidden md:block ${alignRight ? 'md:pr-10' : 'md:pl-10'}`} />
                  <AnimatedSection
                    className={`relative ml-12 md:ml-0 ${alignRight ? 'md:pr-10' : 'md:pl-10'}`}
                    variant={alignRight ? 'slideLeft' : 'slideRight'}
                  >
                    <TiltCard>
                      <div
                        ref={(node) => {
                          cardRefs.current[index] = node;
                        }}
                        className="panel glass-outline relative p-6 sm:p-7 backdrop-blur-none"
                      >
                      <div
                        className={`absolute top-[3.15rem] hidden h-px w-10 bg-gradient-to-r from-accent-soft/85 to-transparent md:block ${
                          alignRight ? 'left-[-2.55rem]' : 'right-[-2.55rem] rotate-180'
                        }`}
                      />
                      <div
                        className={`absolute left-[-2.65rem] top-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface shadow-soft md:top-12 ${
                          alignRight ? 'md:left-[-2.95rem] md:right-auto' : 'md:left-auto md:right-[-2.95rem]'
                        }`}
                      >
                        <span className={`h-4 w-4 rounded-full ${item.current ? 'animate-pulse bg-success shadow-[0_0_20px_rgba(74,222,128,0.9)]' : 'bg-accent-soft shadow-[0_0_16px_rgba(126,246,255,0.7)]'}`} />
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-accent to-accent-soft text-xl font-bold text-white shadow-soft">
                            {item.institution
                              .split(' ')
                              .map((word) => word[0])
                              .slice(0, 2)
                              .join('')}
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-foreground">{item.institution}</h3>
                            <p className="mt-2 text-base font-medium text-accent">{item.degree}</p>
                          </div>
                        </div>
                        {item.current ? (
                          <span className="inline-flex items-center gap-2 rounded-full border border-success/35 bg-success/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-success">
                            <span className="h-2.5 w-2.5 rounded-full bg-success animate-pulse" />
                            Current
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-3">
                        <div className="inline-flex items-center gap-2 rounded-2xl bg-bg/45 px-4 py-3">
                          <CalendarDays size={15} />
                          <span>{item.duration}</span>
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-2xl bg-bg/45 px-4 py-3">
                          <MapPin size={15} />
                          <span>{item.location}</span>
                        </div>
                        <div className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 ${isDark ? 'bg-emerald-400/10 text-emerald-300' : 'bg-emerald-50 text-emerald-700'}`}>
                          <Award size={15} />
                          <span>{item.grade}</span>
                        </div>
                      </div>

                      <div className="mt-6 space-y-3">
                        {item.highlights.map((highlight) => (
                          <div key={highlight} className="flex gap-3 rounded-2xl bg-surface-strong/55 px-4 py-3">
                            <span className="mt-2 h-2 w-2 rounded-full bg-accent-soft" />
                            <span className="text-sm leading-7 text-muted">{highlight}</span>
                          </div>
                        ))}
                      </div>

                        <a
                          href={item.certificate}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:text-accent-soft"
                        >
                          <span>View certificate</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </TiltCard>
                  </AnimatedSection>
                </div>
              );
            })}
          </div>
        </div>

        <AnimatedSection className="mt-12">
          <TiltCard>
            <div className="panel-strong p-7 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Academic Excellence</p>
              <h3 className="mt-4 text-3xl font-bold text-foreground">Scholarship-backed consistency across every stage.</h3>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-muted">
                Consistent high performance throughout my academic journey, with multiple scholarships and recognition
                for excellence in science and mathematics.
              </p>
            </div>
          </TiltCard>
        </AnimatedSection>
      </div>

      <div aria-hidden="true" className="section-bridge text-bg-elevated">
        <svg viewBox="0 0 1440 90" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 60L120 52C240 44 480 28 720 24C960 20 1200 28 1320 32L1440 36V90H1320C1200 90 960 90 720 90C480 90 240 90 120 90H0Z" />
        </svg>
      </div>
    </section>
  );
}
