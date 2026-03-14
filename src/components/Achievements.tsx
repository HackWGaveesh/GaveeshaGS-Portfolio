import { GraduationCap, Star, Trophy } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

const featuredAchievement = {
  title: 'SuperHack 2025 - Global Runner-Up',
  organization: 'SuperOps | AWS | Hack2skill',
  year: '2025',
  type: 'Global Hackathon | $100,000 Prize Pool',
  description:
    'Placed as Global Runner-Up in Theme 1: Growth & Financial Improvement at SuperHack 2025, the largest AI hackathon for IT management. Our team (Lossless) built a multi-agent AI system for MSP operations out of 10,430+ competing teams worldwide.',
  impact:
    'Competed against 10,430+ teams globally and built a production-ready AI system that impressed the jury panel.',
};

const achievementFlow = ['10,430 teams', '476 ideas selected', '187 prototypes', '39 finalists', 'Runner-Up'];

const supportingAchievements = [
  {
    title: 'Karta Catalyst Scholarship',
    organization: 'Karta Initiative',
    year: '2020-2026',
    type: 'Academic Excellence',
    description:
      'Awarded for outstanding academic performance and potential in technology and innovation. This prestigious scholarship recognizes students who demonstrate exceptional promise in their field of study.',
    impact: 'Recognition for academic excellence and innovation potential',
    icon: Star,
  },
  {
    title: 'Vidyashilp University Scholarship',
    organization: 'Vidyashilp University',
    year: '2022-2026',
    type: 'Full Academic Scholarship',
    description:
      'Awarded a complete scholarship covering tuition fees for the entire duration of B.Tech program based on exceptional academic merit and entrance examination performance.',
    impact: 'Full financial support for undergraduate education',
    icon: GraduationCap,
  },
  {
    title: 'JNV Academic Excellence Scholarship',
    organization: 'Jawahar Navodaya Vidyalaya',
    year: '2015-2022',
    type: 'Merit-Based Scholarship',
    description:
      "Received full scholarship for secondary and higher secondary education at one of India's premier residential schools, awarded based on national-level entrance examination and sustained academic excellence.",
    impact: '7 years of quality education with full financial support',
    icon: Trophy,
  },
] as const;

export default function Achievements() {
  const { isDark } = useTheme();

  return (
    <section id="achievements" className="section-shell overflow-hidden bg-bg-elevated">
      <div className="section-inner">
        <SectionHeading
          icon={<Trophy size={14} />}
          label="Achievements"
          sectionNumber="07"
          title={
            <>
              Recognition earned through
              <span className="headline-gradient"> academic excellence and global competition.</span>
            </>
          }
          description="From competing against 10,430+ teams globally to earning prestigious academic scholarships."
        />

        <AnimatedSection>
          <TiltCard>
            <div className="glass-outline overflow-hidden rounded-[2rem] border border-warning/30 bg-[linear-gradient(135deg,rgba(245,158,11,0.12),rgba(255,255,255,0.03),rgba(98,126,255,0.12))] p-7 shadow-glow backdrop-blur-xl lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-warning to-amber-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-950">
                    <Trophy size={14} />
                    Featured milestone
                  </div>
                  <h3 className="mt-6 text-4xl font-bold text-foreground">{featuredAchievement.title}</h3>
                  <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-muted">
                    {featuredAchievement.organization} | {featuredAchievement.year}
                  </p>
                  <p className="mt-5 text-base leading-8 text-muted">{featuredAchievement.description}</p>
                  <div
                    className={`mt-6 rounded-[1.6rem] border p-5 ${
                      isDark ? 'border-warning/20 bg-warning/10' : 'border-warning/20 bg-amber-50/90'
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-warning">Impact</p>
                    <p className="mt-3 text-base leading-8 text-muted">{featuredAchievement.impact}</p>
                  </div>
                </div>

                <div className="panel-strong p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">Journey Funnel</p>
                  <div className="mt-6 grid gap-3">
                    {achievementFlow.map((step, index) => (
                      <div key={step} className="flex items-center gap-3 rounded-[1.35rem] bg-bg/45 px-4 py-4">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-warning to-accent text-sm font-bold text-white shadow-soft">
                          {index + 1}
                        </span>
                        <span className="text-sm font-medium text-muted-strong">{step}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {[
                      ['10,430+', 'Teams'],
                      ['$100K', 'Prize Pool'],
                      ['39', 'Finalists'],
                      ['2nd', 'Global Rank'],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-[1.3rem] bg-surface px-4 py-4 text-center shadow-soft">
                        <p className="text-2xl font-bold text-foreground">{value}</p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </AnimatedSection>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {supportingAchievements.map((achievement, index) => (
            <AnimatedSection
              key={achievement.title}
              className="h-full"
              variant={index % 2 === 0 ? 'scaleIn' : 'fadeUp'}
            >
              <TiltCard className="h-full">
                <div className="glass-outline h-full rounded-[1.8rem] border border-border/70 bg-surface/75 p-6 shadow-panel backdrop-blur-xl">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-accent to-accent-soft text-white shadow-soft">
                    <achievement.icon size={22} />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-muted">{achievement.year}</p>
                  <h3 className="mt-3 text-2xl font-bold text-foreground">{achievement.title}</h3>
                  <p className="mt-3 text-sm font-semibold text-accent">{achievement.organization}</p>
                  <p className="mt-4 text-sm leading-7 text-muted">{achievement.description}</p>
                  <div className="mt-6 rounded-[1.3rem] bg-bg/45 px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{achievement.type}</p>
                    <p className="mt-2 text-sm leading-7 text-muted">{achievement.impact}</p>
                  </div>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-10">
          <div className="rounded-[1.8rem] border border-border/70 bg-surface/70 px-6 py-6 text-center shadow-panel backdrop-blur-xl">
            <p className="text-sm leading-8 text-muted">
              From global hackathon stages to scholarship recognitions - each milestone fuels the
              drive to keep building, keep learning, and keep pushing what&apos;s possible.
            </p>
          </div>
        </AnimatedSection>
      </div>

      <div aria-hidden="true" className="section-bridge text-bg">
        <svg viewBox="0 0 1440 90" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 48L60 56C120 64 240 80 360 84C480 88 600 80 720 68C840 56 960 40 1080 32C1200 24 1320 24 1380 24L1440 24V90H1380C1320 90 1200 90 1080 90C960 90 840 90 720 90C600 90 480 90 360 90C240 90 120 90 60 90H0Z" />
        </svg>
      </div>
    </section>
  );
}

