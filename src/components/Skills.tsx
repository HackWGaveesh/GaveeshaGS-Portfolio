import { BarChart3, Brain, Code2, Wrench } from 'lucide-react';
import { useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { ensureGsapPlugins, gsap } from '../lib/gsap';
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

export default function Skills() {
  const { isDark } = useTheme();
  const reduceMotion = useReducedMotion() ?? false;
  const [activeCategory, setActiveCategory] = useState<keyof typeof skillCategories>('Languages');
  const sectionRef = useRef<HTMLElement | null>(null);
  const polygonRef = useRef<SVGPolygonElement | null>(null);
  const axisRefs = useRef<Array<SVGLineElement | null>>([]);

  const radarData = useMemo(
    () =>
      categoryOrder.map((category) => ({
        category,
        value:
          skillCategories[category].skills.reduce((total, skill) => total + skill.level, 0) /
          skillCategories[category].skills.length,
      })),
    [],
  );

  const activeData = skillCategories[activeCategory];

  useLayoutEffect(() => {
    ensureGsapPlugins();

    if (reduceMotion || !sectionRef.current || !polygonRef.current) {
      return undefined;
    }

    const axes = axisRefs.current.filter(
      (axis): axis is SVGLineElement => axis instanceof SVGLineElement,
    );

    if (axes.length === 0) {
      return undefined;
    }

    axes.forEach((axis) => {
      const length = axis.getTotalLength();
      gsap.set(axis, { strokeDasharray: length, strokeDashoffset: length });
    });

    gsap.set(polygonRef.current, {
      scale: 0,
      opacity: 0.45,
      transformOrigin: '50% 50%',
    });

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      timeline.to(axes, {
        strokeDashoffset: 0,
        duration: 0.56,
        stagger: 0.12,
        ease: 'power2.out',
      });

      timeline.to(
        polygonRef.current,
        {
          scale: 1,
          opacity: 1,
          duration: 0.72,
          ease: 'back.out(1.45)',
        },
        '-=0.2',
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} id="skills" className="section-shell overflow-hidden bg-bg-elevated">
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
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">Capability Radar</p>
                <h3 className="mt-3 text-3xl font-bold text-foreground">Four clusters that shape the work.</h3>
              </div>
            </div>

            <div className="mt-8 rounded-[1.8rem] border border-border/70 bg-surface/75 p-4 sm:p-6">
              <RadarChart data={radarData} axisRefs={axisRefs} polygonRef={polygonRef} />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {radarData.map((item) => (
                <div key={item.category} className="rounded-[1.3rem] bg-bg/45 px-4 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{item.category}</p>
                  <p className="mt-2 text-2xl font-bold text-foreground">{Math.round(item.value)}</p>
                  <p className="mt-1 text-sm text-muted">Weighted strength across the category.</p>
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

                  return (
                    <div
                      key={skill.name}
                      className={`group rounded-[1.55rem] border shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-glow ${scaleClass} ${opacityClass} ${chipClass}`}
                    >
                      <div>
                        <div>
                          <p className="font-semibold">{skill.name}</p>
                          <p className={`mt-2 max-w-xs text-xs leading-6 ${isDark ? 'text-slate-200/75' : 'text-slate-600/80'}`}>
                            {skill.description}
                          </p>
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

function RadarChart({
  data,
  axisRefs,
  polygonRef,
}: {
  data: Array<{ category: string; value: number }>;
  axisRefs: MutableRefObject<Array<SVGLineElement | null>>;
  polygonRef: MutableRefObject<SVGPolygonElement | null>;
}) {
  const size = 320;
  const center = size / 2;
  const radius = 112;
  const rings = [0.25, 0.5, 0.75, 1];

  const points = data.map((entry, index) => {
    const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2;
    const pointRadius = (entry.value / 100) * radius;
    const x = center + Math.cos(angle) * pointRadius;
    const y = center + Math.sin(angle) * pointRadius;
    const labelX = center + Math.cos(angle) * (radius + 28);
    const labelY = center + Math.sin(angle) * (radius + 28);

    return { ...entry, angle, x, y, labelX, labelY };
  });

  const polygonPoints = points.map((point) => `${point.x},${point.y}`).join(' ');
  axisRefs.current = [];

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-full max-w-[22rem]">
      {rings.map((ring) => (
        <circle
          key={ring}
          cx={center}
          cy={center}
          r={radius * ring}
          fill="none"
          stroke="rgba(148, 163, 184, 0.18)"
          strokeWidth="1"
        />
      ))}
      {points.map((point) => (
        <line
          key={point.category}
          ref={(node) => {
            axisRefs.current.push(node);
          }}
          x1={center}
          y1={center}
          x2={center + Math.cos(point.angle) * radius}
          y2={center + Math.sin(point.angle) * radius}
          stroke="rgba(148, 163, 184, 0.22)"
          strokeWidth="1"
        />
      ))}
      <polygon
        ref={polygonRef}
        points={polygonPoints}
        fill="rgba(98, 126, 255, 0.18)"
        stroke="rgba(98, 126, 255, 0.92)"
        strokeWidth="2"
      />
      {points.map((point) => (
        <g key={point.category}>
          <circle cx={point.x} cy={point.y} r="5" fill="rgba(126, 246, 255, 0.95)" />
          <text
            x={point.labelX}
            y={point.labelY}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="currentColor"
            className="fill-muted text-[11px] font-semibold uppercase tracking-[0.2em]"
          >
            {point.category}
          </text>
        </g>
      ))}
    </svg>
  );
}
