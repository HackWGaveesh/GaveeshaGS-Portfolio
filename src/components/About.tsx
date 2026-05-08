import { Briefcase, GraduationCap, Heart, Lightbulb, Target, Trophy, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import AnimatedSection from './AnimatedSection';
import CountUpValue from './CountUpValue';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

const journey = [
  {
    icon: GraduationCap,
    label: 'Academics',
    tone: 'from-accent to-accent-soft',
    text:
      "I'm a final-year B.Tech student specializing in Data Science at Vidyashilp University, with a CGPA of 8.13. My journey started at Jawahar Navodaya Vidyalaya, where I built a strong foundation in science and mathematics before diving into the world of AI.",
  },
  {
    icon: Briefcase,
    label: 'Industry Experience',
    tone: 'from-accent-secondary to-accent-soft',
    text: (
      <>
        I&apos;ve interned at <span className="about-emphasis">Hitachi Energy</span> (anomaly
        detection, time-series forecasting) and <span className="about-emphasis">Tata&apos;s Trent Limited</span> (retail analytics, ML pipelines) - two experiences that taught me
        how ML actually works in production, not just in notebooks. At Jalaposhan Foundation, I
        applied NLP-based workflow automation to community research challenges.
      </>
    ),
  },
  {
    icon: Trophy,
    label: 'Research & Recognition',
    tone: 'from-warning to-accent',
    text: (
      <>
        I&apos;ve published research on <span className="about-emphasis">multi-modal learning</span>{' '}
        and <span className="about-emphasis">reinforcement learning</span> {'\u2014'} two papers
        that came from genuine curiosity about problems at the edge of what ML can do. I also
        hold five Google and Microsoft certifications. And yes, my team placed as Global Runner-Up
        at SuperHack 2025 {'\u2014'} beating 10,430+ teams in a $100K AI hackathon. That one was
        the most fun week of my life.
      </>
    ),
  },
];

const highlights = [
  {
    icon: Target,
    title: 'Production over notebooks',
    description:
      "At Hitachi Energy and Tata Trent I shipped systems that ran with real consequences — not demos. That experience changes how you think about writing code.",
    span: 'lg:col-span-2',
  },
  {
    icon: Lightbulb,
    title: 'Research that publishes',
    description:
      'Published work on multi-modal learning and reinforcement learning — problems I found interesting enough to write about.',
    span: 'lg:col-span-1',
  },
  {
    icon: Heart,
    title: 'Comfortable under pressure',
    description:
      'Production deadlines at Hitachi and Tata taught me that ML systems need to work reliably, not just in notebooks. SuperHack 2025 confirmed it: 72 hours, 10,430 teams, a working prototype that placed second globally.',
    span: 'lg:col-span-1',
  },
];

const focusAreas = [
  'Multi-agent AI systems for enterprise automation',
  'Time-series forecasting and anomaly detection at scale',
  'Fine-tuning LLMs for domain-specific production tasks',
  'Completing my B.Tech and finding the right first role',
];

export default function About() {
  const { isDark } = useTheme();

  return (
    <section id="about" className="section-shell overflow-hidden bg-bg-elevated">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgb(var(--accent)/0.08),transparent_32%)]" />
      <div className="section-inner">
        <SectionHeading
          icon={<User size={14} />}
          label="About"
          sectionNumber="01"
          title={
            <>
              Final year. Three internships.
              <span className="headline-gradient"> One global hackathon win.</span>
            </>
          }
          description="Shipped at Hitachi Energy, Tata Trent, and a $100K competition. Here's the story."
        />

        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <TiltCard className="w-full">
            <AnimatedSection className="panel-strong h-full p-6 sm:p-8 backdrop-blur-none" variant="fadeUp">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">My Journey</p>
                <h3 className="mt-3 text-3xl font-bold text-foreground">I&apos;m 21. Production ML at two companies. Published research. Then a global hackathon. Here&apos;s the full story.</h3>
              </div>
            </div>

            <p className="mt-5 text-base leading-7 text-muted/90">
              I decided early I&apos;d rather ship imperfect code in production than perfect code in a notebook.
              Three internships, two papers, and a global hackathon later{'\u00a0\u2014\u00a0'}still the right call.
            </p>

            <div className="relative mt-8 space-y-6 pl-6">
              <div className="absolute bottom-0 left-3 top-2 w-px bg-[linear-gradient(180deg,rgb(var(--accent)/0.85),rgb(var(--accent)/0.35),transparent)]" />
              {journey.map((item) => (
                <div key={item.label} className="relative rounded-[1.7rem] border border-border/60 bg-surface/75 p-5 shadow-soft">
                  <span className="absolute left-[-1.55rem] top-6 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface">
                    <span className={`h-3 w-3 rounded-full bg-gradient-to-br ${item.tone}`} />
                  </span>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tone} text-white shadow-soft`}>
                      <item.icon size={19} />
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">{item.label}</p>
                  </div>
                  <p className="mt-4 text-base leading-7 text-foreground/80">{item.text}</p>
                </div>
              ))}
            </div>

            <div className={`mt-8 rounded-[1.7rem] border border-border/70 p-6 ${isDark ? 'bg-surface/80' : 'bg-white/90'}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">Current Focus</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {focusAreas.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-bg/40 px-4 py-4">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-accent-soft" />
                    <span className="text-sm leading-6 text-muted-strong">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            </AnimatedSection>
          </TiltCard>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {highlights.map((highlight, index) => (
              <AnimatedSection
                key={highlight.title}
                className={`${highlight.span} h-full`}
                variant={index === 1 ? 'slideRight' : 'scaleIn'}
              >
                <TiltCard className="h-full">
                  <div className="panel glass-outline relative h-full overflow-hidden p-6 backdrop-blur-none">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgb(var(--accent)/0.08),transparent_44%)] opacity-80" />
                    <div className="relative">
                      <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-accent to-accent-soft text-white shadow-soft">
                        <highlight.icon size={22} />
                      </div>
                      <h3 className="mt-6 text-2xl font-bold text-foreground">{highlight.title}</h3>
                      <p className="mt-4 text-base leading-7 text-muted">{highlight.description}</p>
                    </div>
                  </div>
                </TiltCard>
              </AnimatedSection>
            ))}

            <AnimatedSection className="sm:col-span-2" variant="fadeUp">
              <div className="glass-outline overflow-hidden rounded-[2rem] border border-border/70 bg-gradient-to-br from-accent/90 via-accent-soft/90 to-accent-secondary/85 p-7 text-white shadow-glow">
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/75">Quick Stats</p>
                    <p className="mt-3 max-w-[12rem] text-sm leading-6 text-white/80">
                      A snapshot of the milestones shaping the next chapter.
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">
                      <CountUpValue value={3} suffix="+" />
                    </p>
                    <p className="mt-2 text-sm text-white/80">Internships</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">
                      <CountUpValue value={9} suffix="+" />
                    </p>
                    <p className="mt-2 text-sm text-white/80">Projects</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold">
                      <CountUpValue value={5} />
                    </p>
                    <p className="mt-2 text-sm text-white/80">Certifications</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="section-bridge text-bg">
        <svg viewBox="0 0 1440 90" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 45L60 38C120 31 240 17 360 14C480 11 600 17 720 24C840 31 960 38 1080 38C1200 38 1320 31 1380 27L1440 24V90H1380C1320 90 1200 90 1080 90C960 90 840 90 720 90C600 90 480 90 360 90C240 90 120 90 60 90H0Z" />
        </svg>
      </div>
    </section>
  );
}
