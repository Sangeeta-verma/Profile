export type AccentColor = 'orange' | 'yellow' | 'mint';

export interface PersonalInfo {
  name: string;
  brandTag: string;
  role: string;
  profileImage: string;
  yearsOfExperience: string;
  availabilityText: string;
  heroHeading: string;
  heroIntro: string;
  email: string;
  locationPlaceholder: string;
  platforms: string[];
  socialLinks: {
    linkedin: string;
    github: string;
    contra: string;
    upwork: string;
  };
}

export interface AboutHighlight {
  label: string;
  value: string;
  description: string;
  accent: AccentColor;
}

export interface AboutContent {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'layout' | 'server' | 'database' | 'smartphone' | 'wrench';
  accent: AccentColor;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  placeholderNotice: string;
  tags: string[];
  accent: AccentColor;
  previewType: 'dashboard' | 'taxi' | 'api';
  highlights: string[];
  liveUrlPlaceholder: string;
  repoUrlPlaceholder: string;
  screenshotPlaceholder: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverableHint: string;
  iconName: 'code' | 'server' | 'layers' | 'webhook' | 'plug' | 'wrench';
  accent: AccentColor;
}
