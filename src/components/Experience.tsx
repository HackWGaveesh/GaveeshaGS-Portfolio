import { Briefcase, CalendarDays, ChevronDown, ExternalLink, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useTheme } from '../context/ThemeContext';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';

const experiences = [
  {
    company: 'Trent Limited',
    position: 'Data Analytics Intern',
    duration: 'May 2025 - July 2025',
    location: 'Mumbai, Maharashtra',
    type: 'Internship',
    certificate: 'https://drive.google.com/file/d/1o7a42uZtMBlD9t8P8pIgETx6pMLb_zdj/view?usp=sharing',
    achievements: [
      'Implemented Statistical and Machine Learning techniques for anomaly detection in sales data (Zudio & WestSide)',
      'Developed Random Forest model achieving 99% accuracy',
      'Identified and mitigated invalid transactions representing 6% of total invoice value',
      'Improved data integrity and reduced financial discrepancies',
    ],
    skills: ['Machine Learning', 'Random Forest', 'Anomaly Detection', 'Statistical Analysis', 'Python', 'Data Integrity'],
    metrics: [
      { value: '99%', label: 'Model accuracy' },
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
      'Developed NLP-based workflow automation solutions',
      'Reduced manual processing time by 30%',
      'Improved operational efficiency by 15%',
      'Deployed 2 chatbot systems via Power Automate and Copilot Studio',
      'Reduced onboarding time by 20%',
      'Created 2 analytics dashboards benefiting 300+ employees',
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
      'Conducted research and led surveys on water conservation efforts',
      'Engaged with over 100 households across 4 villages',
      'Gathered community insights on water conservation practices',
      'Contributed to sustainable development initiatives',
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
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="section-shell bg-bg-elevated">
      <div className="section-inner">
        <SectionHeading
          icon={<Briefcase size={14} />}
          label="Experience"
          title={
            <>
              Production-minded experience across
              <span className="headline-gradient"> retail, energy, and research.</span>
            </>
          }
          description="Hands-on experience in data analytics, NLP, and research across diverse industries."
        />

        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-[linear-gradient(180deg,rgba(74,222,128,0.9),rgba(108,132,255,0.45),transparent)] md:left-1/2" />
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
                    <div className="panel glass-outline p-6 sm:p-7">
                      <div className="absolute left-[-2.65rem] top-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface shadow-soft md:left-auto md:right-[-2.95rem] md:top-12">
                        <span className={`h-4 w-4 rounded-full bg-gradient-to-br ${experience.accent === 'green' ? 'from-emerald-400 to-accent-soft' : experience.accent === 'violet' ? 'from-fuchsia-400 to-accent' : 'from-accent to-accent-soft'}`} />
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
                          {experience.metrics.map((metric) => (
                            <div key={metric.label} className="rounded-[1.3rem] border border-border/70 bg-surface-strong/60 px-4 py-4 text-center">
                              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                              <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">{metric.label}</p>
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
                                <span className="text-sm leading-7 text-muted">{achievement}</span>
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

                      <a
                        href={experience.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-white' : 'text-foreground'}`}
                      >
                        <span>View certificate</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </AnimatedSection>
                </div>
              );
            })}
          </div>
        </div>

        <AnimatedSection className="mt-12">
          <div className="grid gap-4 rounded-[2rem] border border-border/70 bg-surface/70 p-7 shadow-panel backdrop-blur-xl sm:grid-cols-3">
            {[
              ['3+', 'Internships completed'],
              ['400+', 'People impacted'],
              ['99%', 'Model accuracy achieved'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-[1.5rem] bg-bg/40 px-5 py-5 text-center">
                <p className="text-3xl font-bold text-foreground">{value}</p>
                <p className="mt-2 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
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
