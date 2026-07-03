import { Briefcase, CalendarDays, ChevronDown, ExternalLink, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ensureGsapPlugins, gsap } from '../lib/gsap';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

const experiences = [
  {
    company: 'Bold AI',
    position: 'AI/ML Software Development Intern',
    duration: 'Dec 2025 - Present',
    location: 'Bangalore (Remote)',
    type: 'Internship',
    certificate: '',
    achievements: [
      'Built TrainingBot, a Slack-native platform of 10 autonomous Google ADK agents on Vertex AI Agent Engine, deployed to production',
      'Automated the full AI-training client lifecycle: lead research, outreach, workshop prep, executive readouts, upsell detection, and 12-month nurture',
      'Shipped human-approval gates on every client-facing send, keeping autonomous outreach accountable',
      'Developing Nexus, an AI orchestration platform with multi-agent systems and NLP-driven workflows for calendar management, project tracking, and real-time inference pipelines',
    ],
    skills: ['Google ADK', 'Vertex AI Agent Engine', 'Multi-Agent Systems', 'NLP', 'Slack Platform', 'Python'],
    metrics: [
      { value: '10', label: 'Autonomous agents' },
      { value: '2', label: 'AI platforms' },
    ],
    accent: 'violet',
  },
  {
    company: 'Tata Trent',
    position: 'Data Analytics Intern',
    duration: 'May 2025 - July 2025',
    location: 'Mumbai, Maharashtra',
    type: 'Internship',
    certificate: 'https://drive.google.com/file/d/1o7a42uZtMBlD9t8P8pIgETx6pMLb_zdj/view?usp=sharing',
    achievements: [
      'Implemented Statistical and Machine Learning techniques for anomaly detection in sales data (Zudio & WestSide)',
      'Developed Random Forest model achieving 98% accuracy',
      'Identified and mitigated invalid transactions representing 6% of total invoice value',
      'Improved data integrity and reduced financial discrepancies',
    ],
    skills: ['Machine Learning', 'Random Forest', 'Anomaly Detection', 'Statistical Analysis', 'Python', 'Data Integrity'],
    metrics: [
      { value: '98%', label: 'Model accuracy' },
      { value: '6%', label: 'Invoice value flagged' },
    ],
    accent: 'blue',
  },
  {
    company: 'Hitachi Energy',
    position: 'Natural Language Processing (NLP) Intern',
    duration: 'Jun 2024 - Aug 2024',
    location: 'Bangalore, Karnataka',
    type: 'Internship',
    certificate: 'https://drive.google.com/file/d/1ro2D5nbY3JiWuEyySZloUIEGV8iiwG8j/view?usp=drivesdk',
    achievements: [
      'Built 2 NLP chatbot systems deployed via Power Automate and Copilot Studio, reducing onboarding time by 20%',
      'Automated document processing workflows cutting manual processing time by 30% across the team',
      'Created 2 analytics dashboards used by 300+ employees for operational decision-making',
      'Improved overall operational efficiency by 15% through workflow redesign and automation',
    ],
    skills: ['NLP', 'Power Automate', 'Copilot Studio', 'Chatbot Development', 'Analytics Dashboards', 'Workflow Automation'],
    metrics: [
      { value: '30%', label: 'Processing time reduced' },
      { value: '300+', label: 'Employees benefited' },
    ],
    accent: 'green',
  },
  {
    company: 'Jalaposhan Foundation',
    position: 'Research Intern',
    duration: 'May 2023 - Jul 2023',
    location: 'Bangalore, Karnataka',
    type: 'Research Internship',
    certificate: 'https://drive.google.com/file/d/1rtlkbI3p6GJL4rrof3jwTaeb8CkdCSmZ/view?usp=drivesdk',
    achievements: [
      'Designed and executed field surveys across 4 villages, engaging 100+ households on water conservation practices',
      'Applied NLP-based workflow automation to organise and analyse survey responses at scale',
      'Contributed qualitative and quantitative data to community sustainability research reports',
      'Developed research methodology adapted for rural community engagement in Karnataka',
    ],
    skills: ['Research Methodology', 'Survey Design', 'Data Collection', 'Community Engagement', 'Sustainability', 'Field Research'],
    metrics: [
      { value: '100+', label: 'Households engaged' },
      { value: '4', label: 'Villages covered' },
    ],
    accent: 'violet',
  },
] as const;

const accentClasses = {
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  violet: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20',
};

export default function Experience() {
  const { isDark } = useTheme();
  const reduceMotion = useReducedMotion() ?? false;
  const [expanded, setExpanded] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const metricRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useLayoutEffect(() => {
    ensureGsapPlugins();

    if (reduceMotion || !sectionRef.current || !lineRef.current) {
      return undefined;
    }

    const cards = cardRefs.current.filter(
      (card): card is HTMLDivElement => card instanceof HTMLDivElement,
    );
    const metrics = metricRefs.current.filter(
      (metric): metric is HTMLParagraphElement => metric instanceof HTMLParagraphElement,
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
            x: fromRight ? -76 : 76,
            rotateY: fromRight ? -15 : 15,
            transformOrigin: fromRight ? 'left center' : 'right center',
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.92,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              once: true,
            },
          },
        );
      });

      metrics.forEach((metric) => {
        const rawValue = metric.dataset.value ?? metric.textContent ?? '';
        const match = rawValue.match(/([\d.]+)(.*)/);

        if (!match) {
          return;
        }

        const targetValue = Number(match[1]);
        const suffix = match[2] ?? '';
        const counter = { value: 0 };

        gsap.to(counter, {
          value: targetValue,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: metric,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            metric.textContent = `${Math.round(counter.value)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} id="experience" className="section-shell overflow-hidden bg-bg-elevated">
      <div className="section-inner">
        <SectionHeading
          icon={<Briefcase size={14} />}
          label="Experience"
          sectionNumber="03"
          title={
            <>
              Four real companies.
              <span className="headline-gradient"> Each one shipped something.</span>
            </>
          }
          description="Agents in production at Bold AI. 98% accuracy at Tata. 30% faster workflows at Hitachi."
        />

        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-5 top-0 h-full w-[2px] bg-[linear-gradient(180deg,rgba(74,222,128,1),rgba(108,132,255,0.72),rgba(74,222,128,0.18))] shadow-[0_0_18px_rgba(108,132,255,0.28)] md:left-1/2 md:-translate-x-1/2"
          />
          <div className="space-y-10">
            {experiences.map((experience, index) => {
              const accent = accentClasses[experience.accent];
              const alignRight = index % 2 === 0;
              const isExpanded = expanded === index;

              return (
                <div
                  key={experience.company}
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
                        className="panel glass-outline p-6 sm:p-7 backdrop-blur-none"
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
                        <span
                          className={`h-4 w-4 rounded-full bg-gradient-to-br shadow-[0_0_16px_rgba(126,246,255,0.65)] ${
                            experience.accent === 'green'
                              ? 'from-emerald-400 to-accent-soft'
                              : experience.accent === 'violet'
                              ? 'from-fuchsia-400 to-accent'
                              : 'from-accent to-accent-soft'
                          }`}
                        />
                      </div>

                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${accent}`}>
                            <Sparkles size={12} />
                            <span>{experience.type}</span>
                          </p>
                          <h3 className="mt-4 text-2xl font-bold text-foreground">{experience.company}</h3>
                          <p className="mt-2 text-lg font-medium text-accent">{experience.position}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {experience.metrics.map((metric, metricIndex) => (
                            <div key={metric.label} className="rounded-[1.3rem] border border-border/70 bg-surface-strong/60 px-4 py-4 text-center">
                              <p
                                ref={(node) => {
                                  metricRefs.current[index * 3 + metricIndex] = node;
                                }}
                                data-value={metric.value}
                                className="text-2xl font-bold text-foreground"
                              >
                                {metric.value}
                              </p>
                              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{metric.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted">
                        <div className="inline-flex items-center gap-2 rounded-2xl bg-bg/45 px-4 py-3">
                          <CalendarDays size={15} />
                          <span>{experience.duration}</span>
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-2xl bg-bg/45 px-4 py-3">
                          <MapPin size={15} />
                          <span>{experience.location}</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => setExpanded(isExpanded ? null : index)}
                          className="flex w-full items-center justify-between rounded-[1.3rem] border border-border/70 bg-surface-strong/55 px-4 py-4 text-left"
                        >
                          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                            <TrendingUp size={15} />
                            Key achievements
                          </span>
                          <ChevronDown
                            size={18}
                            className={`text-muted transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </button>
                        <AnimateHeight open={isExpanded}>
                          <div className="mt-4 grid gap-3">
                            {experience.achievements.map((achievement) => (
                              <div key={achievement} className="flex gap-3 rounded-2xl bg-bg/45 px-4 py-4">
                                <span className="mt-2 h-2 w-2 rounded-full bg-accent-soft" />
                                <span className="text-sm leading-6 text-foreground/85">{achievement}</span>
                              </div>
                            ))}
                          </div>
                        </AnimateHeight>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {experience.skills.map((skill) => (
                          <span key={skill} className={`mono-chip border ${accent}`}>
                            {skill}
                          </span>
                        ))}
                      </div>

                        {experience.certificate && (
                          <a
                            href={experience.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-white' : 'text-foreground'}`}
                          >
                            <span>View certificate</span>
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </TiltCard>
                  </AnimatedSection>
                </div>
              );
            })}
          </div>
        </div>

        <AnimatedSection className="mt-12">
          <div className="grid gap-4 rounded-[2rem] border border-border/70 bg-surface/70 p-7 shadow-panel sm:grid-cols-3">
            {[
              ['4', 'Internships completed'],
              ['400+', 'People impacted'],
              ['98%', 'Model accuracy achieved'],
            ].map(([value, label], index) => (
              <div key={label} className="rounded-[1.5rem] bg-bg/40 px-5 py-5 text-center">
                <p
                  ref={(node) => {
                    metricRefs.current[experiences.length * 3 + index] = node;
                  }}
                  data-value={value}
                  className="text-3xl font-bold text-foreground"
                >
                  {value}
                </p>
                <p className="mt-2 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

      </div>

      <div aria-hidden="true" className="section-bridge text-bg">
        <svg viewBox="0 0 1440 120" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 52L1440 0V120H0Z" />
        </svg>
      </div>
    </section>
  );
}

function AnimateHeight({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}
