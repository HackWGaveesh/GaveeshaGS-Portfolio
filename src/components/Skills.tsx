import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, Brain, Code2, Wrench } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import SkillsConstellation from './SkillsConstellation';

const skillCategories = {
  Languages: {
    icon: Code2,
    summary: 'The coding languages I rely on most often for ML, analytics, and product delivery.',
    skills: [
      { name: 'Python', level: 95, description: 'Primary language for data science and ML' },
      { name: 'SQL/MySQL', level: 90, description: 'Database querying and management' },
      { name: 'R', level: 85, description: 'Statistical analysis and data visualization' },
      { name: 'Java', level: 75, description: 'Object-oriented programming' },
      { name: 'C/C++', level: 70, description: 'System programming and algorithms' },
      { name: 'HTML/CSS', level: 85, description: 'Web development and styling' },
    ],
  },
  'Developer Tools': {
    icon: Wrench,
    summary: 'My day-to-day toolkit for notebooks, collaboration, analytics, and shipping work.',
    skills: [
      { name: 'Jupyter Notebook', level: 95, description: 'Interactive data analysis and prototyping' },
      { name: 'Visual Studio Code', level: 90, description: 'Primary code editor' },
      { name: 'Tableau', level: 85, description: 'Data visualization and analytics' },
      { name: 'Power BI', level: 88, description: 'Business intelligence and dashboards' },
      { name: 'Cursor', level: 75, description: 'AI-powered code editor' },
      { name: 'PyCharm', level: 80, description: 'Python development environment' },
      { name: 'Power Apps', level: 75, description: 'Low-code application development' },
      { name: 'Power Automate', level: 75, description: 'Workflow automation' },
      { name: 'Streamlit', level: 80, description: 'ML web app development' },
    ],
  },
  Technologies: {
    icon: Brain,
    summary: 'The technical domains and platforms I go deep on when building AI systems.',
    skills: [
      { name: 'Machine Learning', level: 92, description: 'Scikit-learn, XGBoost, ensemble methods' },
      { name: 'Deep Learning', level: 88, description: 'TensorFlow, neural networks, CNNs' },
      { name: 'Data Science', level: 95, description: 'NumPy, Pandas, statistical analysis' },
      { name: 'Computer Vision', level: 85, description: 'OpenCV, image processing' },
      { name: 'NLP', level: 82, description: 'Text processing and language models' },
      { name: 'GitHub', level: 85, description: 'Version control and collaboration' },
      { name: 'Google Cloud', level: 75, description: 'Cloud computing and ML services' },
      { name: 'AWS Cloud', level: 68, description: 'Amazon Web Services and cloud infrastructure' },
    ],
  },
  'Core Competencies': {
    icon: BarChart3,
    summary: 'The systems thinking, analytics, and execution skills that tie the technical stack together.',
    skills: [
      { name: 'Data Analysis', level: 95, description: 'Statistical analysis and insights' },
      { name: 'AI Development', level: 88, description: 'AI agents and intelligent systems' },
      { name: 'Database Management', level: 85, description: 'Design, optimization, and querying' },
      { name: 'Algorithm Analysis', level: 82, description: 'Complexity analysis and optimization' },
      { name: 'Data Structures', level: 80, description: 'Efficient data organization' },
      { name: 'Operating Systems', level: 75, description: 'System-level programming' },
      { name: 'Project Management', level: 85, description: 'Agile methodologies and leadership' },
    ],
  },
} as const;

const categoryOrder = Object.keys(skillCategories) as Array<keyof typeof skillCategories>;

const coreStrengths = [
  {
    title: 'Production ML systems',
    body: 'Shipped anomaly detection at Tata Trent (99% accuracy) and time-series forecasting at Hitachi Energy — both live in production with real business consequences, not demos.',
  },
  {
    title: 'Python & data at scale',
    body: 'Primary tool across the stack: 445K+ rows for airline fare prediction, 118K samples for emotion recognition, and the full pipeline from raw data to deployed model.',
  },
  {
    title: 'Cross-stack delivery',
    body: 'FastAPI + React + Docker in the SuperHack prototype. SQL-first for analytics at Hitachi and Tata. Tableau and Power BI when stakeholders need answers fast, not code.',
  },
  {
    title: 'Research that ships',
    body: 'Two published papers (multi-modal learning, reinforcement learning) alongside 9+ working prototypes. I write about problems worth solving, then build them.',
  },
];

export default function Skills() {
  const { isDark } = useTheme();
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<keyof typeof skillCategories>('Languages');
  const activeData = skillCategories[activeCategory];

  return (
    <section id="skills" className="section-shell overflow-hidden bg-bg-elevated">
      <SkillsConstellation isDark={isDark} />
      <div className="section-inner relative z-10">
        <SectionHeading
          icon={<Brain size={14} />}
          label="Skills"
          sectionNumber="05"
          title={
            <>
              Python, SQL, PyTorch —
              <span className="headline-gradient"> and the judgment to use each one right.</span>
            </>
          }
          description="Built through real codebases at Hitachi and Tata, not just coursework."
        />

        <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
          <AnimatedSection className="panel-strong p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">Core Strengths</p>
            <h3 className="mt-3 text-3xl font-bold text-foreground">What I actually do well.</h3>
            <div className="mt-8 space-y-4">
              {coreStrengths.map((strength) => (
                <div key={strength.title} className="rounded-[1.7rem] border border-border/60 bg-surface/75 p-5 shadow-soft">
                  <p className="font-semibold text-foreground">{strength.title}</p>
                  <p className="mt-2 text-sm leading-7 text-muted">{strength.body}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection className="panel glass-outline p-6 sm:p-8 backdrop-blur-none">
            <div className="smooth-scroll-x hide-scrollbar flex gap-3 overflow-x-auto pb-2 [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_90%,transparent_100%)] sm:[mask-image:none]">
              {categoryOrder.map((category) => {
                const Icon = skillCategories[category].icon;
                const active = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition ${
                      active ? 'text-white' : 'bg-surface-strong/65 text-muted hover:text-foreground'
                    }`}
                  >
                    {active ? (
                      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent-soft shadow-soft" />
                    ) : null}
                    <Icon size={16} className="relative z-10" />
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Active Cluster</p>
                  <h3 className="mt-3 text-3xl font-bold text-foreground">{activeCategory}</h3>
                </div>
                <p className="max-w-xl text-sm leading-6 text-muted">{activeData.summary}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {activeData.skills.map((skill) => {
                  const isStrong = skill.level >= 90;
                  const isAdvanced = skill.level >= 80;
                  const scaleClass = skill.level >= 90 ? 'px-5 py-4 text-base' : skill.level >= 80 ? 'px-4 py-3.5 text-sm' : 'px-4 py-3 text-sm';
                  const opacityClass = skill.level >= 90 ? 'opacity-100' : skill.level >= 80 ? 'opacity-90' : 'opacity-80';
                  const chipClass = isStrong
                    ? 'border-accent/40 bg-accent/14 text-accent-soft'
                    : isAdvanced
                    ? 'border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary'
                    : 'border-border/80 bg-surface-strong/65 text-muted-strong';

                  const barColor = isStrong
                    ? 'bg-gradient-to-r from-accent to-accent-soft'
                    : isAdvanced
                    ? 'bg-gradient-to-r from-accent-secondary to-accent-soft'
                    : 'bg-gradient-to-r from-muted to-muted-strong';

                  return (
                    <div
                      key={`${activeCategory}-${skill.name}`}
                      className={`group relative overflow-hidden rounded-[1.55rem] border shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-glow ${scaleClass} ${opacityClass} ${chipClass}`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="font-semibold">{skill.name}</p>
                          <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            {skill.level}%
                          </span>
                        </div>
                        <p className={`mt-2 max-w-xs text-xs leading-6 ${isDark ? 'text-slate-200/75' : 'text-slate-600/80'}`}>
                          {skill.description}
                        </p>
                        <div className={`mt-3 h-1 w-full overflow-hidden rounded-full ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
                          <motion.div
                            className={`h-full ${barColor}`}
                            initial={{ width: reduceMotion ? `${skill.level}%` : '0%' }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: reduceMotion ? 0 : 1.1, ease: 'easeOut', delay: reduceMotion ? 0 : 0.15 }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>
        </div>
        <AnimatedSection className="mt-6 text-center">
          <p className="text-sm text-muted">
            Python and SQL used daily at Hitachi Energy and Tata Trent. PyTorch used in published
            research and the SuperHack 2025 prototype. Everything else built through projects that
            are in this portfolio.
          </p>
        </AnimatedSection>
      </div>

      <div aria-hidden="true" className="section-bridge text-bg">
        <svg viewBox="0 0 1440 90" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 24L120 32C240 40 480 56 720 60C960 64 1200 56 1320 52L1440 48V90H1320C1200 90 960 90 720 90C480 90 240 90 120 90H0Z" />
        </svg>
      </div>
    </section>
  );
}
