import { motion } from 'framer-motion';
import {
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { useTheme } from '../context/ThemeContext';
import AnimatedSection from './AnimatedSection';
import MagneticButton from './MagneticButton';
import SectionHeading from './SectionHeading';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFormState: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const SERVICE_ID = 'service_bihu7u6';
const TEMPLATE_ID = 'template_0433uyr';
const USER_ID = 'nB6TLK172KpD_KcNV';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    value: 'gaveeshags2004@gmail.com',
    href: 'mailto:gaveeshags2004@gmail.com',
    description: 'Send me an email for professional inquiries',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 8431672149',
    href: 'tel:+918431672149',
    description: 'Call me for urgent matters',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Bangalore, Karnataka',
    description: 'Available for local opportunities',
  },
] as const;

export default function Contact() {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [focusedField, setFocusedField] = useState<keyof FormState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<{ email?: string }>({});

  const validateEmail = (email: string): string | undefined => {
    if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email address.';
    }
    return undefined;
  };

  useEffect(() => {
    if (submitStatus === 'idle') {
      return undefined;
    }

    const timer = window.setTimeout(() => setSubmitStatus('idle'), 6000);
    return () => window.clearTimeout(timer);
  }, [submitStatus]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((currentValue) => ({
      ...currentValue,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, USER_ID);
      setSubmitStatus('success');
      setFormData(initialFormState);
      setFocusedField(null);
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-shell overflow-hidden bg-bg">
      <div className="section-inner">
        <SectionHeading
          icon={<MessageCircle size={14} />}
          label="Contact"
          sectionNumber="08"
          title={
            <>
              Graduating June 2026.
              <span className="headline-gradient"> Let&apos;s figure out what comes next.</span>
            </>
          }
          description="Actively looking for data science and ML engineering roles starting mid-2026. Usually reply within 24 hours."
        />

        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <AnimatedSection className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-surface/78 p-6 shadow-panel backdrop-blur-none sm:p-8">
            <div className="world-grid absolute inset-0 opacity-60" />
            <div className="absolute -right-10 bottom-0 flex h-44 w-44 items-center justify-center rounded-full bg-accent/10 text-accent-soft blur-[1px]">
              <MapPin size={74} />
            </div>
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">Get in touch</p>
              <h3 className="mt-4 text-3xl font-bold text-foreground">Graduating June 2026. Open to full-time roles and anything interesting before then.</h3>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                I&apos;m actively looking for data science and ML engineering roles starting mid-2026.
                Interested in companies building real AI products {'\u2014'} not just integrating
                APIs. Response time is usually under 24 hours.
              </p>

              <div className="mt-8 space-y-4">
                {contactMethods.map((method) => {
                  const Icon = method.icon;

                  const sharedClassName =
                    'group flex items-center gap-4 rounded-[1.5rem] border border-border/70 bg-surface-strong/55 p-4 transition hover:-translate-y-1 hover:border-accent/30';

                  const content = (
                    <>
                      <div className="flex h-12 w-12 items-center justify-center rounded-[1.2rem] bg-gradient-to-br from-accent to-accent-soft text-white shadow-soft">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{method.title}</p>
                        <p className="mt-2 text-base font-semibold text-foreground">{method.value}</p>
                        <p className="mt-1 text-sm text-muted">{method.description}</p>
                      </div>
                    </>
                  );

                  if ('href' in method) {
                    return (
                      <a key={method.title} href={method.href} className={sharedClassName}>
                        {content}
                      </a>
                    );
                  }

                  return (
                    <div key={method.title} className={sharedClassName}>
                      {content}
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  {
                    label: 'LinkedIn',
                    href: 'https://www.linkedin.com/in/gaveeshags/',
                    icon: Linkedin,
                  },
                  {
                    label: 'GitHub',
                    href: 'https://github.com/HackWGaveesh',
                    icon: Github,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/80 px-5 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-1 hover:border-accent/30"
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>

              <div className={`mt-8 rounded-[1.7rem] border p-6 ${isDark ? 'border-accent/20 bg-accent/10' : 'border-accent/15 bg-accent/5'}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Resume</p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Get a comprehensive overview of my experience, skills, and achievements.
                </p>
                <a
                  href="/GaveeshaGS_Resume.pdf"
                  download
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-soft px-5 py-3 text-sm font-semibold text-white shadow-soft"
                >
                  <Download size={16} />
                  <span>Download resume</span>
                </a>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="panel glass-outline p-6 sm:p-8">
            <h3 className="text-3xl font-bold text-foreground">Send a message</h3>
            <p className="mt-4 text-base leading-7 text-muted">
              Open to full-time roles from mid-2026 and interesting projects before then — data science, machine learning,
              and AI. Drop a message and I&apos;ll get back within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <FloatingField
                  label="Name"
                  name="name"
                  value={formData.name}
                  focused={focusedField === 'name'}
                  onFocus={setFocusedField}
                  onBlur={() => setFocusedField(null)}
                  onChange={handleInputChange}
                />
                <div>
                  <FloatingField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    focused={focusedField === 'email'}
                    onFocus={setFocusedField}
                    onBlur={(e) => {
                      setFocusedField(null);
                      const emailError = validateEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: emailError }));
                    }}
                    onChange={(e) => {
                      handleInputChange(e);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: validateEmail(e.target.value) }));
                      }
                    }}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 px-4 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <FloatingField
                label="Subject"
                name="subject"
                value={formData.subject}
                focused={focusedField === 'subject'}
                onFocus={setFocusedField}
                onBlur={() => setFocusedField(null)}
                onChange={handleInputChange}
              />

              <FloatingField
                label="Message"
                name="message"
                value={formData.message}
                focused={focusedField === 'message'}
                onFocus={setFocusedField}
                onBlur={() => setFocusedField(null)}
                onChange={handleInputChange}
                textarea
              />

              <MagneticButton
                as="button"
                type="submit"
                disabled={isSubmitting}
                className={`flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-semibold text-white shadow-soft transition ${
                  submitStatus === 'success'
                    ? 'bg-emerald-500'
                    : submitStatus === 'error'
                    ? 'bg-rose-500'
                    : 'bg-gradient-to-r from-accent to-accent-soft'
                } ${isSubmitting ? 'cursor-not-allowed opacity-80' : 'hover:-translate-y-1 hover:shadow-glow'}`}
                animate={submitStatus === 'success' ? { scale: [1, 1.02, 1] } : { scale: 1 }}
              >
                <motion.span
                  animate={
                    submitStatus === 'success'
                      ? { x: [0, 10, 34], y: [0, -4, -16], opacity: [1, 1, 0] }
                      : { x: 0, y: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                  {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </motion.span>
                <span>
                  {isSubmitting
                    ? 'Sending...'
                    : submitStatus === 'success'
                    ? 'Message sent'
                    : submitStatus === 'error'
                    ? 'Try again'
                    : 'Send message'}
                </span>
              </MagneticButton>

              {submitStatus === 'success' ? (
                <p className="rounded-[1.3rem] border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                  Thank you for your message! I&apos;ll get back to you soon.
                </p>
              ) : null}
              {submitStatus === 'error' ? (
                <p className="rounded-[1.3rem] border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-300">
                  Failed to send message. Please try again later.
                </p>
              ) : null}
            </form>
          </AnimatedSection>
        </div>
      </div>

      <div aria-hidden="true" className="section-bridge text-bg-elevated">
        <svg viewBox="0 0 1440 90" fill="currentColor" preserveAspectRatio="none">
          <path d="M0 72L120 64C240 56 480 40 720 36C960 32 1200 40 1320 44L1440 48V90H1320C1200 90 960 90 720 90C480 90 240 90 120 90H0Z" />
        </svg>
      </div>
    </section>
  );
}

function FloatingField({
  label,
  name,
  value,
  onChange,
  onFocus,
  onBlur,
  focused,
  type = 'text',
  textarea = false,
}: {
  label: string;
  name: keyof FormState;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFocus: (name: keyof FormState) => void;
  onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  focused: boolean;
  type?: string;
  textarea?: boolean;
}) {
  const active = focused || value.length > 0;
  const fieldId = `contact-${name}`;
  const sharedClassName =
    'w-full rounded-[1.5rem] border border-border/70 bg-surface/75 px-4 pb-4 pt-6 text-sm text-foreground shadow-soft transition focus:border-accent/40';

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => onFocus(name)}
          onBlur={onBlur}
          rows={6}
          required
          aria-label={label}
          className={`${sharedClassName} resize-none`}
        />
      ) : (
        <input
          id={fieldId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => onFocus(name)}
          onBlur={onBlur}
          required
          aria-label={label}
          className={sharedClassName}
        />
      )}
      <label htmlFor={fieldId} className={`floating-label ${active ? 'floating-label-active' : ''}`}>{label}</label>
    </div>
  );
}
