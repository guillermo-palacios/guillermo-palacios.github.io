// Shape of src/content/es.json and en.json. Both are checked with `satisfies SiteContent` in
// src/i18n/utils.ts, so a missing key or a wrong type makes `astro check` fail.
// Strings starting with "TODO" mark pending content; ui/Todo highlights them (task 10).
import type { Locale } from '../i18n/config';

export interface NavItem {
  id: string;
  label: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Highlight {
  title: string;
  text: string;
}

export interface Job {
  role: string;
  // Small line under the role, inside its heading.
  roleNote: string;
  company: string;
  period: string;
  location: string;
  context: string;
  description: string;
  highlights: Highlight[];
  chips: string[];
}

export interface StackRow {
  area: string;
  primary: string[];
  secondary: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    ogImage: string;
  };
  ui: {
    skipLink: string;
    // Prefix of the ~/path labels over each section title, the same in every language.
    pathPrefix: string;
    // Visible logo text, hidden below 768 px; homeLink (the link's accessible name) must start
    // with it (WCAG 2.5.3).
    brand: string;
    homeLink: string;
    downloadCv: string;
    nav: {
      label: string;
      items: NavItem[];
    };
    menu: {
      // Fixed name of the menu button; the open/closed state comes from the native aria-expanded.
      label: string;
      // Name of the menu panel's navigation landmark.
      panelLabel: string;
    };
    // Language switcher: a group (label) with one link per locale. Each link shows `short` and
    // its accessible name is "short, name" (WCAG 2.5.3), spoken in its own language.
    languages: {
      label: string;
      items: Record<Locale, { short: string; name: string }>;
    };
    theme: {
      toLight: string;
      toDark: string;
    };
    // Visible text of the hero pills, which is also their whole accessible name (no aria-label).
    social: {
      github: string;
      linkedin: string;
    };
  };
  profile: {
    name: string;
    role: string;
    location: string;
    email: string;
    // Subject of every mailto link (ui/MailLink).
    mailSubject: string;
    github: string;
    linkedin: string;
  };
  hero: {
    // The h1 (name only, spec §6.1).
    name: string;
    // Role line under the h1: {word} marks where the rotating word goes (roleWords, exactly 3).
    // roleSr is the whole line for screen readers, since the rotating words are aria-hidden.
    roleLine: string;
    roleWords: string[];
    roleSr: string;
    subtitle: string;
    portraitAlt: string;
    cta: {
      // Also the CV button of the mobile menu panel and of Contact.
      cv: string;
    };
    // Chips of the hero carousel, in the design's order, and the carousel's accessible name.
    technologies: string[];
    technologiesLabel: string;
  };
  experience: {
    title: string;
    // ~/path label over the h2 (ui/SectionHead), without the ui.pathPrefix.
    path: string;
    // Accessible name of the chip carousel.
    technologiesLabel: string;
    items: Job[];
  };
  projects: {
    title: string;
    // Field names from the spec; summary and links are not shown as visible text (PLAN task 10).
    labels: {
      summary: string;
      engineering: string;
      stack: string;
      decisions: string;
      metrics: string;
      links: string;
    };
    moodnest: {
      name: string;
      context: string;
      summary: string;
      engineering: string;
      // One technology name per entry, the same in ES and EN: one TechPill each.
      stack: string[];
      links: Link[];
      // Alt texts of src/assets/moodnest/moodnest-1..5.jpg, in that order.
      screenshotAlts: string[];
    };
    portfolio: {
      name: string;
      summary: string;
      decisions: string[];
      metrics: string;
      links: Link[];
    };
  };
  stack: {
    title: string;
    columns: {
      area: string;
      primary: string;
      secondary: string;
    };
    rows: StackRow[];
  };
  ai: {
    title: string;
    items: string[];
    // Optional sentence on what he always reviews before accepting changes (spec §6.5).
    personalReview?: string;
  };
  education: {
    title: string;
    degree: {
      title: string;
      institution: string;
      note: string;
    };
    languages: {
      label: string;
      items: string[];
    };
    continuousLearning: {
      label: string;
      text: string;
    };
    certificationsLabel: string;
    certifications: Certification[];
  };
  contact: {
    title: string;
    labels: {
      status: string;
      modality: string;
      links: string;
    };
    status: string;
    modality: string[];
    links: {
      email: string;
      linkedin: string;
      github: string;
    };
  };
}
