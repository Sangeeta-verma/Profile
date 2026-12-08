import { useState } from 'react';
import { ArrowUpRight, Image, MapPin, ServerCog } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import './Projects.css';

function ProjectPreviewArtwork({ type }: { type: ProjectItem['previewType'] }) {
  if (type === 'dashboard') {
    return (
      <div className="project-preview project-preview--dashboard" aria-hidden="true">
        <div className="preview-topbar">
          <span className="preview-pill preview-pill--orange" />
          <span className="preview-pill preview-pill--yellow" />
          <span className="preview-pill preview-pill--mint" />
        </div>
        <div className="preview-dash-body">
          <div className="preview-dash-sidebar">
            <span className="bar bar--active" />
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </div>
          <div className="preview-dash-main">
            <div className="preview-dash-cards">
              <div className="mini-stat mini-stat--orange" />
              <div className="mini-stat mini-stat--yellow" />
              <div className="mini-stat mini-stat--mint" />
            </div>
            <div className="preview-dash-chart">
              <span style={{ height: '42%' }} />
              <span style={{ height: '74%' }} />
              <span style={{ height: '56%' }} />
              <span style={{ height: '88%' }} />
              <span style={{ height: '65%' }} />
              <span style={{ height: '92%' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'taxi') {
    return (
      <div className="project-preview project-preview--taxi" aria-hidden="true">
        <div className="preview-route-map">
          <svg viewBox="0 0 280 130" className="preview-route-svg">
            <path
              d="M28 96 C 85 92, 95 36, 152 44 C 198 50, 208 26, 252 30"
              fill="none"
              stroke="#F7C948"
              strokeWidth="3.5"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
            <circle cx="28" cy="96" r="8" fill="#FF6B35" />
            <circle cx="152" cy="44" r="6" fill="#A8E6CF" />
            <circle cx="252" cy="30" r="8" fill="#A8E6CF" />
          </svg>
          <div className="preview-taxi-chips">
            <span className="taxi-chip taxi-chip--yellow">
              <MapPin size={12} /> Pickup → Drop-off
            </span>
            <span className="taxi-chip taxi-chip--mint">REST API Sync</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview project-preview--api" aria-hidden="true">
      <div className="preview-api-list">
        <div className="api-row">
          <span className="api-method api-method--mint">GET</span>
          <span className="api-path">/api/v1/resources</span>
          <span className="api-code">200</span>
        </div>
        <div className="api-row">
          <span className="api-method api-method--orange">POST</span>
          <span className="api-path">/api/v1/auth/session</span>
          <span className="api-code">201</span>
        </div>
        <div className="api-row">
          <span className="api-method api-method--yellow">PATCH</span>
          <span className="api-path">/api/v1/records/:id</span>
          <span className="api-code">200</span>
        </div>
      </div>
      <div className="preview-api-footer">
        <ServerCog size={14} />
        <span>NestJS Modules · Prisma ORM · PostgreSQL</span>
      </div>
    </div>
  );
}

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      ref={ref}
      className={`section projects reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow--orange">Featured Projects</span>
          <h2 id="projects-heading" className="section-title">
            Selected architectures &amp; sample project showcases.
          </h2>
          <p className="section-subtitle">
            Sample project cards highlighting frontend, mobile, and backend capabilities. Actual
            screenshots, live URLs, and repositories are clearly marked as editable placeholders.
          </p>
        </div>

        <div className="projects__grid">
          {FEATURED_PROJECTS.map((project, index) => (
            <article key={project.id} className={`project-card accent-${project.accent}`}>
              <div className="project-card__visual">
                <ProjectPreviewArtwork type={project.previewType} />
                <div className="project-card__visual-badges">
                  <span className="project-card__index">0{index + 1}</span>
                  <span className="project-card__placeholder-badge">
                    <Image size={12} aria-hidden="true" />
                    Placeholder Preview
                  </span>
                </div>
              </div>

              <div className="project-card__body">
                <span className="project-card__category">{project.category}</span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>

                <div className="project-card__tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="project-card__btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Project Details
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
