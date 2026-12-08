import { useState } from 'react';
import {
  Activity,
  Box,
  Braces,
  Code2,
  Container,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layout,
  Palette,
  Plug,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Table2,
  Webhook,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import type { SkillCategory } from '../types/portfolio';
import './Skills.css';

function renderCategoryIcon(iconName: SkillCategory['iconName']) {
  switch (iconName) {
    case 'layout':
      return <Layout size={20} />;
    case 'server':
      return <Server size={20} />;
    case 'database':
      return <Database size={20} />;
    case 'smartphone':
      return <Smartphone size={20} />;
    case 'wrench':
      return <Wrench size={20} />;
  }
}

function renderSkillIcon(skillName: string) {
  switch (skillName) {
    case 'React.js':
      return <Code2 size={15} />;
    case 'JavaScript':
      return <Braces size={15} />;
    case 'TypeScript':
      return <FileCode2 size={15} />;
    case 'HTML5':
      return <Globe size={15} />;
    case 'CSS3':
      return <Palette size={15} />;
    case 'Node.js':
      return <Server size={15} />;
    case 'NestJS':
      return <Box size={15} />;
    case 'REST API Development':
      return <Webhook size={15} />;
    case 'API Integration':
      return <Plug size={15} />;
    case 'PostgreSQL':
      return <Database size={15} />;
    case 'Prisma ORM':
      return <Table2 size={15} />;
    case 'React Native':
      return <Smartphone size={15} />;
    case 'Git':
      return <GitBranch size={15} />;
    case 'Docker':
      return <Container size={15} />;
    case 'Postman':
      return <Send size={15} />;
    case 'PM2':
      return <Activity size={15} />;
    case 'Nginx':
      return <ShieldCheck size={15} />;
    default:
      return <Code2 size={15} />;
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { ref, isVisible } = useReveal<HTMLElement>();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className={`section skills reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="skills__top">
          <div className="section-header skills__header">
            <span className="eyebrow eyebrow--yellow">Technical Skills</span>
            <h2 id="skills-heading" className="section-title">
              A focused full-stack toolkit built for reliability.
            </h2>
            <p className="section-subtitle">
              From responsive React.js interfaces and React Native mobile apps to NestJS backends,
              PostgreSQL databases, and Dockerized deployments.
            </p>
          </div>

          <div className="skills__filters" role="group" aria-label="Filter skills by category">
            <button
              type="button"
              className={`skills__filter-btn ${selectedCategory === 'all' ? 'skills__filter-btn--active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Stack
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`skills__filter-btn ${
                  selectedCategory === category.id ? 'skills__filter-btn--active' : ''
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="skills__grid">
          {visibleCategories.map((category) => (
            <article key={category.id} className={`skill-card accent-${category.accent}`}>
              <div className="skill-card__head">
                <div className="skill-card__icon" aria-hidden="true">
                  {renderCategoryIcon(category.iconName)}
                </div>
                <div>
                  <h3 className="skill-card__title">{category.title}</h3>
                  <p className="skill-card__subtitle">{category.subtitle}</p>
                </div>
              </div>

              <ul className="skill-card__list">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="skill-pill">
                    <span className="skill-pill__icon" aria-hidden="true">
                      {renderSkillIcon(skill.name)}
                    </span>
                    <span className="skill-pill__content">
                      <span className="skill-pill__name">{skill.name}</span>
                      {skill.note && <span className="skill-pill__note">{skill.note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
