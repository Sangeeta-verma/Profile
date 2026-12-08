import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className={`modal-panel accent-${project.accent}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-panel__top">
          <div>
            <span className="modal-panel__category">{project.category}</span>
            <h3 id="project-modal-title" className="modal-panel__title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-panel__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        <p className="modal-panel__summary">{project.summary}</p>

        <div className="modal-panel__section">
          <h4>Sample Architecture &amp; Scope</h4>
          <ul className="modal-panel__list">
            {project.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-panel__section">
          <h4>Technologies</h4>
          <div className="modal-panel__tags">
            {project.tags.map((tag) => (
              <span key={tag} className="modal-panel__tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-panel__footer">
          <a href="#contact" className="btn btn-primary" onClick={onClose}>
            Discuss a Similar Project
          </a>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
