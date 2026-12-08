import { ArrowUp, Briefcase, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo" aria-hidden="true">
            <Terminal size={17} />
          </span>
          <div>
            <p className="footer__name">
              {PERSONAL_INFO.name} · <span>{PERSONAL_INFO.role}</span>
            </p>
            <p className="footer__sub">
              {PERSONAL_INFO.availabilityText} · {PERSONAL_INFO.locationPlaceholder}
            </p>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer__actions">
          <a
            href={PERSONAL_INFO.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-link"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socialLinks.contra}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-link"
            aria-label="Contra"
          >
            <Sparkles size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socialLinks.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-link"
            aria-label="Upwork"
          >
            <Briefcase size={17} />
          </a>
          <a href="#hero" className="footer__top-btn" aria-label="Back to top">
            <ArrowUp size={16} />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
