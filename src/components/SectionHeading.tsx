import type { ReactNode } from 'react';
import AnimatedSection from './AnimatedSection';

interface SectionHeadingProps {
  icon: ReactNode;
  label: string;
  title: ReactNode;
  description: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  icon,
  label,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <AnimatedSection
      className={align === 'center' ? 'mx-auto mb-16 max-w-4xl text-center' : 'mb-14 max-w-3xl'}
    >
      <div className={`flex ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        <span className="eyebrow">
          {icon}
          <span>{label}</span>
        </span>
      </div>
      <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-muted sm:text-xl">{description}</p>
    </AnimatedSection>
  );
}
