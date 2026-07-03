import { useEffect, useRef } from 'react';
import { subscribeToLenisScroll } from './useLenis';
import { sectionOrder } from '../lib/navigation';

const BASE_TITLE = 'Gaveesha G S | Data Science & AI Engineer';

const sectionTitles: Record<string, string> = {
  home: BASE_TITLE,
  about: 'About | Gaveesha G S',
  education: 'Education | Gaveesha G S',
  experience: 'Experience | Gaveesha G S',
  projects: 'Projects | Gaveesha G S',
  skills: 'Skills | Gaveesha G S',
  certifications: 'Certifications | Gaveesha G S',
  achievements: 'Achievements | Gaveesha G S',
  contact: 'Contact | Gaveesha G S',
};

export function useSectionTitle() {
  const currentSection = useRef('home');

  useEffect(() => {
    const unsubscribe = subscribeToLenisScroll(() => {
      const scrollY = window.scrollY;
      let active = 'home';

      for (const sectionId of sectionOrder) {
        const el = document.getElementById(sectionId);
        if (el && el.offsetTop - 200 <= scrollY) {
          active = sectionId;
        }
      }

      if (active !== currentSection.current) {
        currentSection.current = active;
        document.title = sectionTitles[active] ?? BASE_TITLE;
      }
    });

    return unsubscribe;
  }, []);
}
