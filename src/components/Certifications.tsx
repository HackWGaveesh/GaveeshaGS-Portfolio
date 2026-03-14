import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { useState, type MouseEvent, type ReactNode } from 'react';
import { useTheme } from '../context/ThemeContext';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';

const certifications = [
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    platform: 'Coursera',
    date: '2024',
    credentialUrl: 'https://www.credly.com/badges/f8b29530-c733-4e5b-8763-9f5474abe542/public_url',
    skills: ['Data Analysis', 'SQL', 'Tableau', 'R Programming', 'Data Visualization'],
    description:
      'Comprehensive program covering data analysis fundamentals, SQL querying, data visualization, and statistical analysis.',
    logo: '/Certificate_Logos/Google Data Analytics Professional Certificate.png',
  },
  {
    title: 'Google Advanced Data Analytics Professional Certificate',
    issuer: 'Google',
    platform: 'Coursera',
    date: '2024',
    credentialUrl: 'https://www.credly.com/badges/12854353-3379-4f21-84e5-96042bdc4b53/public_url',
    skills: ['Machine Learning', 'Python', 'Statistical Analysis', 'Predictive Modeling', 'Advanced Analytics'],
    description:
      'Advanced program focusing on machine learning, predictive analytics, and statistical modeling using Python.',
    logo: '/Certificate_Logos/Google Advanced Data Analytics Professional Certificate.png',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google',
    platform: 'Coursera',
    date: '2024',
    credentialUrl: 'https://www.credly.com/badges/d81754b5-e99f-46fe-9d1e-426b5fdfaa46/public_url',
    skills: ['Artificial Intelligence', 'Machine Learning', 'AI Ethics', 'AI Applications', 'Responsible AI'],
    description:
      'Foundational course covering AI concepts, applications, and ethical considerations in AI development.',
    logo: '/Certificate_Logos/Google AI Essentials.png',
  },
  {
    title: 'Google Project Management Professional Certificate',
    issuer: 'Google',
    platform: 'Coursera',
    date: '2024',
    credentialUrl: 'https://www.credly.com/badges/7743ca6c-fb18-4862-bde2-c84cd54a3ea2/public_url',
    skills: ['Project Management', 'Agile', 'Scrum', 'Leadership', 'Risk Management'],
    description:
      'Comprehensive project management program covering Agile methodologies, leadership, and project execution.',
    logo: '/Certificate_Logos/Google Project Management Professional Certificate.png',
  },
  {
    title: 'Microsoft Power BI Data Analyst Specialization',
    issuer: 'Microsoft',
    platform: 'Coursera',
    date: '2024',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/1X5M02F4TW2P',
    skills: ['Power BI', 'Data Modeling', 'DAX', 'Business Intelligence', 'Dashboard Design'],
    description:
      'Specialized program focusing on Power BI for business intelligence, data modeling, and dashboard creation.',
    logo: '/Certificate_Logos/Microsoft Power BI Data Analyst.png',
  },
];

export default function Certifications() {
  const { isDark } = useTheme();

  return (
    <section id="certifications" className="section-shell bg-bg">
      <div className="section-inner">
        <SectionHeading
          icon={<Award size={14} />}
          label="Certifications"
          title={
            <>
              Industry-recognized learning with a
              <span className="headline-gradient"> strong analytics and AI backbone.</span>
            </>
          }
          description="Professional certifications demonstrating expertise in data science, AI, and project management."
        />

        <AnimatedSection className="hide-scrollbar overflow-x-auto">
          <div className="flex gap-6 pb-4">
            {certifications.map((certification) => (
              <TiltCard key={certification.title}>
                <div className="flex h-full min-h-[30rem] w-[20rem] flex-col rounded-[2rem] border border-border/70 bg-surface/75 p-6 shadow-panel backdrop-blur-xl sm:w-[24rem]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-white/90 p-3 shadow-soft">
                      <img
                        src={certification.logo}
                        alt={`${certification.issuer} certification logo`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-emerald-300 bg-emerald-50 text-emerald-700'}`}>
                      <ShieldCheck size={13} />
                      Verified
                    </span>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                      {certification.issuer} · {certification.platform}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-foreground">{certification.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{certification.description}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {certification.skills.map((skill) => (
                      <span key={skill} className="mono-chip">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-8">
                    <div className="divider-gradient mb-5" />
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Issued</p>
                        <p className="mt-2 text-lg font-semibold text-foreground">{certification.date}</p>
                      </div>
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-4 py-3 text-sm font-semibold text-white shadow-soft"
                      >
                        <span>Verify credential</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-10">
          <div className="grid gap-4 rounded-[2rem] border border-border/70 bg-surface/70 p-7 shadow-panel backdrop-blur-xl sm:grid-cols-3">
            {[
              ['5', 'Total certifications'],
              ['100%', 'Verification-ready credentials'],
              ['3', 'Primary learning platforms'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-[1.5rem] bg-bg/45 px-5 py-5 text-center">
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

function TiltCard({ children }: { children: ReactNode }) {
  const [transform, setTransform] = useState('perspective(1200px) rotateX(0deg) rotateY(0deg)');

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    setTransform(`perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
  };

  return (
    <div
      className="shrink-0 transition-transform duration-200"
      onMouseMove={handleMove}
      onMouseLeave={() => setTransform('perspective(1200px) rotateX(0deg) rotateY(0deg)')}
      style={{ transform }}
    >
      {children}
    </div>
  );
}
