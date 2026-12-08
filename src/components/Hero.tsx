import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import './Hero.css';

type StackTab = 'frontend' | 'backend' | 'infra';

interface StackPreview {
  id: StackTab;
  label: string;
  file: string;
  badgeColor: 'orange' | 'yellow' | 'mint';
  lines: string[];
  tags: string[];
}

const STACK_PREVIEWS: Record<StackTab, StackPreview> = {
  frontend: {
    id: 'frontend',
    label: 'Frontend & Mobile',
    file: 'ui-architecture.ts',
    badgeColor: 'orange',
    lines: [
      'const clientStack = {',
      '  web: ["React.js", "TypeScript", "HTML5", "CSS3"],',
      '  mobile: ["React Native", "REST Integration"],',
      '  focus: "Responsive UI & accessible UX",',
      '};',
    ],
    tags: ['React.js', 'TypeScript', 'React Native'],
  },
  backend: {
    id: 'backend',
    label: 'Backend & APIs',
    file: 'api-service.module.ts',
    badgeColor: 'yellow',
    lines: [
      'const backendStack = {',
      '  runtime: "Node.js",',
      '  framework: "NestJS",',
      '  endpoints: "REST API Development & Integration",',
      '  contracts: "Validated DTOs & clean modules",',
      '};',
    ],
    tags: ['Node.js', 'NestJS', 'REST APIs'],
  },
  infra: {
    id: 'infra',
    label: 'Data & DevOps',
    file: 'schema-deploy.prisma',
    badgeColor: 'mint',
    lines: [
      'const deliveryStack = {',
      '  database: ["PostgreSQL", "Prisma ORM"],',
      '  workflow: ["Git", "Postman"],',
      '  hosting: ["Docker", "PM2", "Nginx"],',
      '};',
    ],
    tags: ['PostgreSQL', 'Prisma ORM', 'Docker'],
  },
};

export function Hero() {
  const [activeTab, setActiveTab] = useState<StackTab>('frontend');
  const currentPreview = STACK_PREVIEWS[activeTab];

  return (
    <section id="hero" className="hero">
      <div className="hero__glow hero__glow--orange" aria-hidden="true" />
      <div className="hero__glow hero__glow--yellow" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__availability" role="status">
            <span className="hero__pulse-dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.availabilityText}</span>
            <span className="hero__exp-pill">{PERSONAL_INFO.yearsOfExperience} Exp</span>
          </div>

          <h1 className="hero__title">
            Building <span className="hero__title-highlight">Reliable Web Applications</span> That
            Solve Real Problems.
          </h1>

          <p className="hero__intro">{PERSONAL_INFO.heroIntro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              View My Projects
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let&apos;s Work Together
            </a>
          </div>

          <div className="hero__platforms" aria-label="Freelance platforms">
            <span className="hero__platforms-label">
              <Globe size={15} aria-hidden="true" />
              Open for international clients on:
            </span>
            <div className="hero__platform-pills">
              {PERSONAL_INFO.platforms.map((platform) => (
                <span key={platform} className="hero__platform-pill">
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__profile-card">
            <div className="hero__avatar-ring">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                className="hero__avatar-img"
              />
            </div>
            <div className="hero__profile-meta">
              <span className="hero__profile-name">{PERSONAL_INFO.name}</span>
              <span className="hero__profile-role">
                {PERSONAL_INFO.role} · Hisar, India
              </span>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card__header">
              <div className="hero-card__dots" aria-hidden="true">
                <span className="dot dot--orange" />
                <span className="dot dot--yellow" />
                <span className="dot dot--mint" />
              </div>
              <span className="hero-card__filename">{currentPreview.file}</span>
              <span className="hero-card__badge">
                <Sparkles size={12} aria-hidden="true" />
                JS / TS
              </span>
            </div>

            <div className="hero-card__tabs" role="tablist" aria-label="Core technical stack preview">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'frontend'}
                className={`hero-card__tab ${activeTab === 'frontend' ? 'hero-card__tab--active-orange' : ''}`}
                onClick={() => setActiveTab('frontend')}
              >
                <Code2 size={14} aria-hidden="true" />
                Frontend
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'backend'}
                className={`hero-card__tab ${activeTab === 'backend' ? 'hero-card__tab--active-yellow' : ''}`}
                onClick={() => setActiveTab('backend')}
              >
                <Server size={14} aria-hidden="true" />
                Backend
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'infra'}
                className={`hero-card__tab ${activeTab === 'infra' ? 'hero-card__tab--active-mint' : ''}`}
                onClick={() => setActiveTab('infra')}
              >
                <Database size={14} aria-hidden="true" />
                Data &amp; Ops
              </button>
            </div>

            <pre className="hero-card__code" aria-live="polite">
              <code>
                {currentPreview.lines.map((line, idx) => (
                  <span key={line} className="hero-card__line">
                    <span className="hero-card__line-num">{idx + 1}</span>
                    <span>{line}</span>
                  </span>
                ))}
              </code>
            </pre>

            <div className="hero-card__footer">
              <div className="hero-card__tags">
                {currentPreview.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`hero-card__tag hero-card__tag--${currentPreview.badgeColor}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="hero-card__status">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Production-Ready Mindset</span>
              </div>
            </div>
          </div>

          <div className="hero__floating-badge">
            <Layers size={16} aria-hidden="true" />
            <span>Web Apps · REST APIs · React Native</span>
          </div>
        </div>
      </div>
    </section>
  );
}
