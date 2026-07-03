import { motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  BookOpen,
  Code,
  ExternalLink,
  FileText,
  FolderOpen,
  Github,
  Play,
  Star,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { projects, type ProjectRecord } from '../data/projects';
import { useTheme } from '../context/ThemeContext';
import { ensureGsapPlugins, gsap } from '../lib/gsap';
import AnimatedSection from './AnimatedSection';
import ModalShell from './ModalShell';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';

const categories = ['All', 'AI/ML', 'Data Science', 'Full Stack', 'Research', 'Database'] as const;

const categoryStyles: Record<ProjectRecord['category'], string> = {
  'AI/ML': 'from-fuchsia-500 to-violet-500',
  'Data Science': 'from-sky-500 to-cyan-400',
  'Full Stack': 'from-accent to-accent-soft',
  Research: 'from-amber-500 to-orange-500',
  Database: 'from-emerald-500 to-teal-500',
};

export default function Projects() {
  const { isDark } = useTheme();
  const reduceMotion = useReducedMotion() ?? false;
  const [selectedFilter, setSelectedFilter] = useState<(typeof categories)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const deckRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const handleOpenProject = (event: Event) => {
      const title = (event as CustomEvent<string>).detail;
      const project = projects.find((entry) => entry.title === title);
      if (project) {
        setSelectedProject(project);
      }
    };

    window.addEventListener('openProject', handleOpenProject);
    return () => window.removeEventListener('openProject', handleOpenProject);
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') {
      return projects;
    }
    return projects.filter((project) => project.category === selectedFilter);
  }, [selectedFilter]);

  const featuredProject = filteredProjects.find((project) => project.highlight);
  const gridProjects = filteredProjects.filter((project) => project !== featuredProject);

  useLayoutEffect(() => {
    ensureGsapPlugins();

    if (reduceMotion) {
      return undefined;
    }

    const cards = deckRefs.current.filter(
      (card): card is HTMLDivElement => card instanceof HTMLDivElement,
    );

    if (cards.length === 0) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 54,
          rotate: -3,
          scale: 0.96,
          x: (index: number) => (index % 3 - 1) * 22,
          transformOrigin: '50% 0%',
        },
        {
          autoAlpha: 1,
          y: 0,
          rotate: 0,
          scale: 1,
          x: 0,
          duration: 0.82,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );
    }, gridRef);

    return () => ctx.revert();
  }, [gridProjects.length, reduceMotion, selectedFilter]);

  return (
    <section id="projects" className="section-shell overflow-hidden bg-bg">
      <div className="section-inner">
        <SectionHeading
          icon={<Code size={14} />}
          label="Projects"
          sectionNumber="04"
          title={
            <>
              Nine projects. <span className="headline-gradient">Ranging from production ML to research.</span>
            </>
          }
          description="Full-stack AI systems, data science pipelines, and academic research — each one built to learn something real."
        />

        <AnimatedSection className="mb-12">
          <div className="hide-scrollbar flex gap-3 overflow-x-auto rounded-full border border-border/70 bg-surface/70 p-2 shadow-soft backdrop-blur-xl">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedFilter(category)}
                className={`relative whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition ${
                  selectedFilter === category ? 'text-white' : 'text-muted hover:text-foreground'
                }`}
              >
                {selectedFilter === category ? (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent-soft shadow-soft"
                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  />
                ) : null}
                <span className="relative z-10">{category}</span>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {featuredProject ? (
          <AnimatedSection className="mb-8" variant="fadeUp">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(featuredProject)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedProject(featuredProject);
                }
              }}
              className="group w-full cursor-pointer text-left"
            >
              <TiltCard>
                <div className="glass-outline overflow-hidden rounded-[2rem] border border-border/70 bg-surface/75 shadow-glow">
                  <div className="grid gap-8 p-7 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-warning to-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                          <Star size={13} />
                          Featured build
                        </span>
                        <span className={`mono-chip border-accent/20 ${isDark ? 'bg-accent/10 text-accent-soft' : 'bg-accent/10 text-accent'}`}>
                          {featuredProject.duration}
                        </span>
                      </div>
                      <h3 className="mt-6 max-w-2xl text-3xl font-bold text-foreground sm:text-4xl">{featuredProject.title}</h3>
                      <p className="mt-5 max-w-3xl text-base leading-7 text-muted">{featuredProject.description}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {featuredProject.technologies.map((tech) => (
                          <span key={tech} className="mono-chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-8 flex flex-wrap gap-4">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setSelectedProject(featuredProject);
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-5 py-3 text-sm font-semibold text-white shadow-soft"
                        >
                          <ExternalLink size={15} />
                          <span>Explore case study</span>
                        </button>
                        {featuredProject.demoVideo ? (
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setVideoUrl(featuredProject.demoVideo ?? null);
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/85 px-5 py-3 text-sm font-semibold text-foreground"
                          >
                            <Play size={15} />
                            <span>Watch prototype demo</span>
                          </button>
                        ) : null}
                      </div>
                    </div>

                    <div className="panel-strong flex flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Journey funnel</p>
                        <div className="mt-5 space-y-3">
                          {featuredProject.achievements.slice(0, 3).map((achievement) => (
                            <div key={achievement} className="rounded-[1.35rem] bg-bg/45 px-4 py-4 text-sm leading-6 text-muted">
                              {achievement}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-8 grid grid-cols-3 gap-3">
                        {Object.entries(featuredProject.stats ?? {}).map(([label, value]) => (
                          <div key={label} className="rounded-[1.2rem] bg-surface px-4 py-4 text-center shadow-soft">
                            <p className="text-xl font-bold text-foreground">{value}</p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </AnimatedSection>
        ) : null}

        <div ref={gridRef} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {gridProjects.map((project, index) => (
            <AnimatedSection
              key={project.title}
              className="h-full"
              variant={index % 3 === 0 ? 'slideLeft' : index % 3 === 1 ? 'fadeUp' : 'slideRight'}
            >
              <TiltCard
                ref={(node) => {
                  deckRefs.current[index] = node;
                }}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group glass-outline flex h-full w-full flex-col overflow-hidden rounded-[1.9rem] border border-border/70 bg-surface/72 p-6 text-left shadow-panel transition duration-300 hover:-translate-y-2 hover:shadow-glow"
                  data-cursor="interactive"
                  data-cursor-text="View"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${categoryStyles[project.category]} opacity-0 blur-2xl transition duration-500 group-hover:opacity-10`} />
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className={`inline-flex rounded-full bg-gradient-to-r ${categoryStyles[project.category]} px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white`}>
                        {project.category}
                      </div>
                      {project.category === 'Research' ? (
                        <span className="mono-chip border-warning/20 bg-warning/10 text-warning">
                          <BookOpen size={13} />
                          Paper
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-5 text-2xl font-bold text-foreground transition group-hover:text-accent">
                      {project.title}
                    </h3>
                    {project.duration ? <p className="mt-3 text-sm text-muted">{project.duration}</p> : null}
                    <p className="mt-4 text-sm leading-6 text-muted">{project.description}</p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {Object.entries(project.stats ?? {}).map(([label, value]) => (
                        <div key={label} className="rounded-[1.2rem] bg-bg/45 px-3 py-3 text-center">
                          <p className="text-base font-bold text-foreground">{value}</p>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="mono-chip">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 ? (
                        <span className="mono-chip">+{project.technologies.length - 4} more</span>
                      ) : null}
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-6">
                      <span className="text-sm font-semibold text-accent">Open details</span>
                      <div className="flex items-center gap-2">
                        {project.demoVideo ? (
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-surface-strong/60 text-danger">
                            <Play size={15} />
                          </span>
                        ) : null}
                        {project.pdfPath ? (
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-surface-strong/60 text-muted">
                            <FileText size={15} />
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </button>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenVideo={setVideoUrl}
        onOpenPdf={setPdfUrl}
      />

      <MediaModal
        open={Boolean(videoUrl)}
        onClose={() => setVideoUrl(null)}
        title="Project demo video"
      >
        {videoUrl ? (
          <video
            src={videoUrl}
            controls
            autoPlay
            muted
            className="no-audio h-full max-h-[78vh] w-full rounded-[1.3rem] object-contain"
          />
        ) : null}
      </MediaModal>

      <ModalShell
        open={Boolean(pdfUrl)}
        onClose={() => setPdfUrl(null)}
        labelledBy="project-paper"
        className="items-start"
        panelClassName="max-w-5xl"
        closeLabel="Close PDF viewer"
      >
        <div className="flex max-h-[90vh] flex-col">
          <div className="border-b border-border/70 px-6 py-5 pr-20">
            <h2 id="project-paper" className="text-xl font-bold text-foreground">
              Research paper viewer
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {pdfUrl ? (
                <>
                  <a
                    href={pdfUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-4 py-2 text-sm font-semibold text-white shadow-soft"
                  >
                    <FileText size={15} />
                    <span>Download</span>
                  </a>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-4 py-2 text-sm font-semibold text-foreground"
                  >
                    <ExternalLink size={15} />
                    <span>Open in new tab</span>
                  </a>
                </>
              ) : null}
            </div>
          </div>
          <div className="min-h-[65vh] flex-1 bg-bg p-4">
            {pdfUrl ? <iframe src={pdfUrl} className="h-full min-h-[65vh] w-full rounded-[1.25rem] border-0" title="PDF Viewer" /> : null}
          </div>
        </div>
      </ModalShell>

      <div aria-hidden="true" className="section-bridge text-bg-elevated">
        <svg viewBox="0 0 1440 90" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 36L80 44C160 52 320 68 480 72C640 76 800 68 960 56C1120 44 1280 28 1360 20L1440 12V90H1360C1280 90 1120 90 960 90C800 90 640 90 480 90C320 90 160 90 80 90H0Z" />
        </svg>
      </div>
    </section>
  );
}

function ProjectModal({
  project,
  onClose,
  onOpenVideo,
  onOpenPdf,
}: {
  project: ProjectRecord | null;
  onClose: () => void;
  onOpenVideo: (value: string | null) => void;
  onOpenPdf: (value: string | null) => void;
}) {
  const isResearch = project?.category === 'Research';

  return (
    <ModalShell
      open={Boolean(project)}
      onClose={onClose}
      labelledBy="project-modal-title"
      className="items-start"
      panelClassName="max-w-5xl"
      closeLabel="Close project details"
    >
      {project ? (
        <div>
          <div className={`border-b border-border/70 px-6 py-6 pr-20 ${isResearch ? 'bg-warning/10' : 'bg-surface-strong/60'}`}>
            {isResearch ? (
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-warning">Research Paper</p>
            ) : null}
            <h2 id="project-modal-title" className="mt-3 text-3xl font-bold text-foreground">
              {project.title}
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
              {project.duration ? <span>{project.duration}</span> : null}
              <span className={`inline-flex rounded-full bg-gradient-to-r ${categoryStyles[project.category]} px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white`}>
                {project.category}
              </span>
            </div>
          </div>

          <div className="space-y-8 p-6">
            {project.stats ? (
              <div className="grid gap-4 sm:grid-cols-3">
                {Object.entries(project.stats).map(([label, value]) => (
                  <div key={label} className="rounded-[1.4rem] border border-border/70 bg-surface-strong/60 px-5 py-5 text-center">
                    <p className="text-2xl font-bold text-foreground">{value}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{label}</p>
                  </div>
                ))}
              </div>
            ) : null}

            <div>
              <div className="mb-3 flex items-center gap-2">
                {isResearch ? <BookOpen size={18} className="text-warning" /> : <Code size={18} className="text-accent" />}
                <h3 className="text-lg font-semibold text-foreground">{isResearch ? 'Abstract' : 'Project overview'}</h3>
              </div>
              <p className="text-base leading-7 text-muted">{project.description}</p>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2">
                {isResearch ? <BarChart3 size={18} className="text-warning" /> : <Trophy size={18} className="text-warning" />}
                <h3 className="text-lg font-semibold text-foreground">{isResearch ? 'Key results' : 'Key achievements'}</h3>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {project.achievements.map((item) => (
                  <div key={item} className="flex gap-3 rounded-[1.35rem] bg-surface-strong/55 px-4 py-4">
                    <span className={`mt-2 h-2 w-2 rounded-full ${isResearch ? 'bg-warning' : 'bg-accent-soft'}`} />
                    <span className="text-sm leading-6 text-muted">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2">
                {isResearch ? <Target size={18} className="text-warning" /> : <Zap size={18} className="text-success" />}
                <h3 className="text-lg font-semibold text-foreground">{isResearch ? 'Methodology & techniques' : 'Key features'}</h3>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {project.features.map((item) => (
                  <div key={item} className="flex gap-3 rounded-[1.35rem] bg-bg/45 px-4 py-4">
                    <span className={`mt-2 h-2 w-2 rounded-full ${isResearch ? 'bg-warning' : 'bg-success'}`} />
                    <span className="text-sm leading-6 text-muted">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground">Technologies used</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="mono-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className={`rounded-[1.7rem] border border-border/70 p-5 ${isResearch ? 'bg-warning/10' : 'bg-accent/10'}`}>
              <div className="mb-2 flex items-center gap-2">
                <Target size={18} className={isResearch ? 'text-warning' : 'text-accent'} />
                <h3 className="text-lg font-semibold text-foreground">{isResearch ? 'Conclusion & significance' : 'Impact & significance'}</h3>
              </div>
              <p className="text-base leading-7 text-muted">{project.impact}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.demoVideo ? (
                <button
                  type="button"
                  onClick={() => onOpenVideo(project.demoVideo ?? null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-danger to-warning px-5 py-3 text-sm font-semibold text-white shadow-soft"
                >
                  <Play size={15} />
                  <span>Watch demo</span>
                </button>
              ) : null}
              {project.pdfPath ? (
                <button
                  type="button"
                  onClick={() => onOpenPdf(project.pdfPath ?? null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-warning to-accent px-5 py-3 text-sm font-semibold text-white shadow-soft"
                >
                  <FileText size={15} />
                  <span>Read paper</span>
                </button>
              ) : null}
              {project.driveLink ? (
                <a
                  href={project.driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-5 py-3 text-sm font-semibold text-foreground"
                >
                  <FolderOpen size={15} />
                  <span>Project files</span>
                </a>
              ) : null}
              {project.hackathonLink ? (
                <a
                  href={project.hackathonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-warning/35 bg-warning/10 px-5 py-3 text-sm font-semibold text-warning"
                >
                  <Trophy size={15} />
                  <span>Winner highlights</span>
                </a>
              ) : null}
              {project.github ? (
                Array.isArray(project.github) ? (
                  project.github.map((link, index) => (
                    <a
                      key={link}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-5 py-3 text-sm font-semibold text-foreground"
                    >
                      <Github size={15} />
                      <span>Repository {index + 1}</span>
                    </a>
                  ))
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-5 py-3 text-sm font-semibold text-foreground"
                  >
                    <Github size={15} />
                    <span>View repository</span>
                  </a>
                )
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </ModalShell>
  );
}

function MediaModal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      labelledBy="project-media-modal"
      panelClassName="max-w-5xl bg-black"
      closeLabel="Close media viewer"
    >
      <div className="bg-black p-4 pt-14">
        <h2 id="project-media-modal" className="sr-only">
          {title}
        </h2>
        {children}
      </div>
    </ModalShell>
  );
}
