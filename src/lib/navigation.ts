// All 9 page sections, in page order (used for scroll tracking, titles, footer)
export const allSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

export const sectionOrder = allSections.map((section) => section.id);

// Grouped nav pills in page order; id = section the pill scrolls to
export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
] as const;

// Which nav pill lights up for each section on the page
export const sectionToNavId: Record<(typeof allSections)[number]['id'], string> = {
  home: 'home', // no pill — nothing highlighted on the hero
  about: 'about',
  education: 'education',
  experience: 'experience',
  projects: 'projects',
  skills: 'skills',
  certifications: 'certifications',
  achievements: 'certifications',
  contact: 'contact',
};

export type NavItem = (typeof navItems)[number];
