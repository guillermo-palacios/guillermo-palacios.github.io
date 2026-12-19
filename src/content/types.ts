// Shape of src/content/es.json and en.json. Both are checked with `satisfies SiteContent` in
// src/i18n/utils.ts, so a missing key or a wrong type makes `astro check` fail.
// Strings starting with "TODO" mark pending content; ui/Todo highlights them (task 10).
import type { Locale } from '../i18n/config';

export interface NavItem {
  id: string;
  label: string;
}

export interface Highlight {
  title: string;
  text: string;
}

export interface TermRow {
  term: string;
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

export interface StackGroup {
  area: string;
  // Technology names, the same in ES and EN (ui/Chip).
  items: string[];
}

export interface AiPhase {
  name: string;
  items: string[];
  link?: string;
}

export interface LanguageCert {
  name: string;
  issuer: string;
  status: string;
  // CEFR level of the exam and whether it is passed (it fills the scale) or in preparation.
  level: string;
  done: boolean;
}

export interface LanguageItem {
  name: string;
  // Shown on the right when the language has no certificates (native).
  level?: string;
  certs?: LanguageCert[];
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
    // Alternative text of the Open Graph image (config OG_IMAGES), shared by every page.
    ogImageAlt: string;
    // og:site_name, the same on every page.
    siteName: string;
    // Texts of the Open Graph image, read only by scripts/make-og.mjs: the ~/path label next to
    // the monogram, the role line ("{accent}" marks where roleAccent goes, in the accent colour)
    // and the two monospaced lines, written as they show (the degree line in capitals).
    ogCard: {
      path: string;
      role: string;
      roleAccent: string;
      tech: string;
      degree: string;
    };
  };
  ui: {
    skipLink: string;
    // Prefix of the ~/path labels over each section title, the same in every language.
    pathPrefix: string;
    // Visible logo text, hidden below 768 px; homeLink (the link's accessible name) must start
    // with it (WCAG 2.5.3). homePageLink is its name on the other pages, where it leads to the
    // home page instead of #top.
    brand: string;
    homeLink: string;
    homePageLink: string;
    downloadCv: string;
    // Text before the link to the new URL on the old /es/ redirect pages (src/pages/es/), shown
    // only if the browser blocks their refresh. Spanish pages only; the key is in every locale.
    movedTo: string;
    nav: {
      label: string;
      items: NavItem[];
    };
    menu: {
      // Fixed name and tooltip of the menu button; the open/closed state comes from the native
      // aria-expanded.
      label: string;
      // Name of the menu panel's navigation landmark.
      panelLabel: string;
    };
    // Language switcher: a group (label) with one link per locale. Each link shows `short` and
    // its accessible name is "short, name" (WCAG 2.5.3), spoken in its own language. Tooltips:
    // switch on the link to the other locale, current on the current one. label is also the
    // visible label over the group in the footer's preferences.
    languages: {
      label: string;
      switch: string;
      current: string;
      items: Record<Locale, { short: string; name: string }>;
    };
    // Accessible name and tooltip of the theme button, following the state.
    theme: {
      toLight: string;
      toDark: string;
    };
    // Footer button that stops everything moving on its own (WCAG 2.2.2): two labels that follow
    // the state, like the theme toggle, which are also its tooltip. label is the visible label
    // over it.
    motion: {
      label: string;
      pause: string;
      resume: string;
    };
    // github and linkedin: visible text of the contact links (footer, Contact). The *Profile
    // strings are the accessible name and the tooltip of the hero's icon buttons.
    social: {
      github: string;
      linkedin: string;
      githubProfile: string;
      linkedinProfile: string;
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
    path: string;
    moodnest: {
      tag: string;
      name: string;
      summary: string;
      // The big grade is aria-hidden; gradeSr says it in full. gradeLabel is its label, one entry
      // per line.
      grade: string;
      gradeSr: string;
      gradeLabel: string[];
      // Repository button: visible text and accessible name, which starts with it (WCAG 2.5.3).
      repoCta: string;
      repoLabel: string;
      repo: string;
      pillars: Highlight[];
      // One technology name per entry, the same in ES and EN (ui/Chip), and the carousel's name.
      stack: string[];
      stackLabel: string;
      // Coverflow (scripts/coverflow.ts). {caption} and {n} are filled in when rendering.
      // The caption under it is "counter separator caption" on one line, and counter and caption
      // on two lines without the separator below 768 px.
      gallery: {
        label: string;
        roleDescription: string;
        captions: string[];
        current: string;
        show: string;
        prev: string;
        next: string;
        pick: string;
        counter: string;
        separator: string;
      };
      // Alt texts of src/assets/moodnest/moodnest-1..5-*.webp, in that order.
      screenshotAlts: string[];
    };
    portfolio: {
      tag: string;
      name: string;
      summary: string;
      chips: string[];
      repoCta: string;
      repoLabel: string;
      repo: string;
      // The terminal window: its title and its rows (term in accent, then the text).
      terminalTitle: string;
      decisions: TermRow[];
      metrics: TermRow;
    };
  };
  stack: {
    title: string;
    path: string;
    // Six cards in the design's layout (the first one full width); the word wall behind them is
    // built from the same items.
    groups: StackGroup[];
  };
  ai: {
    title: string;
    path: string;
    lead: string;
    // The tickets: "{phaseLabel} · {name}" on top, then the name, the items and the footer.
    // link, in one phase only, closes its item with a link to This portfolio.
    phaseLabel: string;
    phases: AiPhase[];
    ticket: {
      assignedTo: string;
      assignee: string;
      reviewer: string;
      reviewerName: string;
    };
    // Signed quote: the big sentence, two paragraphs and the signature.
    quote: {
      text: string;
      body: string[];
      signature: string;
    };
  };
  education: {
    title: string;
    path: string;
    degree: {
      // Small label on top of the card, then the degree, its specialization and the university.
      heading: string;
      title: string;
      specialization: string;
      institution: string;
      period: string;
      status: string;
      grade: string;
      thesisLabel: string;
      thesisName: string;
    };
    languages: {
      label: string;
      items: LanguageItem[];
      // CEFR bar under the language with certificates (role="img", scaleLabel is its name).
      scale: string[];
      scaleLabel: string;
    };
    continuousLearning: {
      label: string;
      status: string;
      text: string;
    };
    // Not rendered while empty (spec rule).
    certificationsLabel: string;
    certifications: Certification[];
  };
  contact: {
    title: string;
    path: string;
    // Status bar on top of the card: "label value" twice.
    statusLabel: string;
    status: string;
    locationLabel: string;
    location: string;
    // "before {word} after", with seven rotating words (aria-hidden); sr is the whole question
    // for screen readers.
    headline: {
      before: string;
      words: string[];
      after: string;
      sr: string;
    };
    lead: string;
    // Line over the big email link.
    mailIntro: string;
  };
  footer: {
    // aria-label of the <footer>, and of its navigation.
    label: string;
    navLabel: string;
    credits: string;
    creditsLink: string;
    navHeading: string;
    backToTop: string;
    contactHeading: string;
    email: string;
    preferencesHeading: string;
    copyright: string;
    a11yLink: string;
  };
  // Accessibility statement (its own page, pages/[lang]/[a11y].astro): the WCAG 2.2 AA goal, what
  // has been checked and what is missing, with no conformance claim (no independent audit).
  a11y: {
    meta: {
      title: string;
      description: string;
    };
    title: string;
    // Link above the title and button after the card, both to the home page of the language.
    backLink: string;
    homeLink: string;
    intro: string;
    status: {
      heading: string;
      text: string;
    };
    // Tests run and their result, each one true for the date of the statement.
    checks: {
      heading: string;
      items: string[];
    };
    measures: {
      heading: string;
      items: string[];
    };
    // Numbered list.
    limitations: {
      heading: string;
      items: string[];
    };
    // "before {email} after": the email (profile.email) is a mailto link.
    report: {
      heading: string;
      before: string;
      after: string;
    };
    // iso fills the datetime of <time>.
    date: {
      label: string;
      text: string;
      iso: string;
    };
  };
  // Bilingual 404 page (pages/404.astro): both languages on one page, each with a link to its
  // home page; the <title> joins both titles.
  notFound: {
    title: string;
    text: string;
    link: string;
  };
}
