import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface SkillsConstellationProps {
  isDark: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function createParticles(width: number, height: number) {
  return Array.from({ length: 48 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.12,
    vy: (Math.random() - 0.5) * 0.12,
  })) satisfies Particle[];
}

export default function SkillsConstellation({ isDark }: SkillsConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const showDesktopCanvas = useMediaQuery('(min-width: 1024px) and (hover: hover)');

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !showDesktopCanvas) {
      return undefined;
    }

    const context = canvas.getContext('2d');

    if (!context) {
      return undefined;
    }

    let frame = 0;
    let particles: Particle[] = [];
    let isPaused = document.hidden;

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dotColor = isDark ? 'rgba(126, 246, 255, 0.2)' : 'rgba(59, 91, 219, 0.12)';
      const lineColor = isDark ? 'rgba(108, 132, 255, 0.14)' : 'rgba(59, 91, 219, 0.08)';

      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        if (!reduceMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > width) {
            particle.vx *= -1;
          }

          if (particle.y < 0 || particle.y > height) {
            particle.vy *= -1;
          }
        }

        context.beginPath();
        context.fillStyle = dotColor;
        context.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
        context.fill();

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const nextParticle = particles[nextIndex];
          const dx = particle.x - nextParticle.x;
          const dy = particle.y - nextParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 120) {
            continue;
          }

          context.beginPath();
          context.strokeStyle = lineColor;
          context.lineWidth = 1 - distance / 120;
          context.moveTo(particle.x, particle.y);
          context.lineTo(nextParticle.x, nextParticle.y);
          context.stroke();
        }
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;

      if (!parent) {
        return;
      }

      const rect = parent.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = rect.width * ratio;
      canvas.height = rect.height * ratio;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = createParticles(rect.width, rect.height);
      draw();
    };

    const render = () => {
      if (!isPaused) {
        draw();
      }

      frame = window.requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      isPaused = document.hidden;

      if (!isPaused) {
        draw();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    if (reduceMotion) {
      draw();
    } else {
      frame = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.cancelAnimationFrame(frame);
    };
  }, [isDark, reduceMotion, showDesktopCanvas]);

  if (!showDesktopCanvas) {
    return null;
  }

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0 hidden lg:block" aria-hidden="true" />;
}
