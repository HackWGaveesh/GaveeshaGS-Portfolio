import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { scrollToSection } from '../hooks/useLenis';
import { navItems } from '../lib/navigation';

const footerLinks = navItems.filter((item) =>
  ['about', 'experience', 'projects', 'skills', 'contact'].includes(item.id),
);

export default function Footer() {
  const { isDark } = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-bg-elevated">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="section-inner py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.7fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Gaveesha G S</p>
            <h3 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
              Building ML systems that work in production, not just in presentations.
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
              Final year at Vidyashilp University, graduating June 2026. Previously shipping ML at
              Hitachi Energy and Tata Trent. Published researcher. Open to what&apos;s next.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gaveeshags/', icon: Linkedin },
                { label: 'GitHub', href: 'https://github.com/HackWGaveesh', icon: Github },
                { label: 'Email', href: 'mailto:gaveeshags2004@gmail.com', icon: Mail },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/70 bg-surface/80 text-muted shadow-soft backdrop-blur-xl"
                    whileHover={{ y: -4, scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    aria-label={item.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Navigate</p>
            <div className="mt-5 flex flex-col gap-3">
              {footerLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-sm font-medium text-muted transition hover:text-foreground"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">Contact</p>
            <div className="mt-5 space-y-3 text-sm text-muted">
              <p>gaveeshags2004@gmail.com</p>
              <p>+91 8431672149</p>
              <p>Bangalore, Karnataka</p>
            </div>
            <a
              href="/GaveeshaGS_Resume.pdf"
              download
              className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold ${isDark ? 'border-accent/30 bg-accent/10 text-accent-soft' : 'border-accent/20 bg-accent/5 text-accent'}`}
            >
              Resume download
            </a>
          </div>
        </div>

        <div className="mt-10 divider-gradient" />
        <div className="mt-6 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Gaveesha G S &middot; Built with React, TypeScript & Tailwind CSS</p>
          <p>Designed to feel intentional in both dark and light mode.</p>
        </div>
      </div>
    </footer>
  );
}
