import { useRef, type ReactNode } from 'react';
import AnimatedSection from './AnimatedSection';
import { useCharacterReveal } from '../hooks/useCharacterReveal';

interface SectionHeadingProps {
  icon: ReactNode;
  label: string;
  title: ReactNode;
  description: string;
  sectionNumber: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  icon,
  label,
  title,
  description,
  sectionNumber,
  align = 'center',
}: SectionHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useCharacterReveal(headingRef, {
    start: 'top 88%',
    stagger: 0.022,
    y: 28,
    rotateX: -22,
    duration: 0.6,
  });

  return (
    <AnimatedSection
      className={align === 'center' ? 'mx-auto mb-14 max-w-5xl text-center' : 'mb-12 max-w-4xl'}
    >
      <div className={`section-heading ${align === 'center' ? '' : 'pt-6'}`}>
        <span
          aria-hidden="true"
          className={`section-number ${align === 'center' ? 'section-number-center' : 'section-number-left'}`}
        >
          {sectionNumber}
        </span>
        <div className={`relative z-10 flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
          <span className="eyebrow">
            {icon}
            <span>{label}</span>
          </span>
        </div>
        <h2
          ref={headingRef}
          className="relative z-10 mt-5 text-balance font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          style={{ perspective: '1000px', overflow: 'hidden' }}
        >
          {title}
        </h2>
        <p className="relative z-10 mt-4 text-lg leading-8 text-muted sm:text-xl">{description}</p>
      </div>
    </AnimatedSection>
  );
}
