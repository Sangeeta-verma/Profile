import { Check, MapPin } from 'lucide-react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`section about reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about__layout">
          <div className="about__story">
            <span className="eyebrow eyebrow--mint">{ABOUT_CONTENT.eyebrow}</span>
            <h2 id="about-heading" className="section-title">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="about__paragraphs">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="about__principles">
              <div className="about__principle">
                <Check size={16} aria-hidden="true" />
                <span>Clear architecture &amp; readable TypeScript</span>
              </div>
              <div className="about__principle">
                <Check size={16} aria-hidden="true" />
                <span>Practical problem-solving over unnecessary complexity</span>
              </div>
              <div className="about__principle">
                <Check size={16} aria-hidden="true" />
                <span>Reliable communication for remote international teams</span>
              </div>
            </div>
          </div>

          <div className="about__portrait-col">
            <figure className="about-portrait">
              <div className="about-portrait__frame">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                  className="about-portrait__img"
                />
              </div>
              <figcaption className="about-portrait__caption">
                <div>
                  <strong className="about-portrait__name">{PERSONAL_INFO.name}</strong>
                  <span className="about-portrait__role">{PERSONAL_INFO.role}</span>
                </div>
                <span className="about-portrait__location">
                  <MapPin size={14} aria-hidden="true" />
                  Hisar, India
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="about__highlights">
          {ABOUT_CONTENT.highlights.map((item) => (
            <article key={item.label} className={`about-card accent-${item.accent}`}>
              <span className="about-card__label">{item.label}</span>
              <h3 className="about-card__value">{item.value}</h3>
              <p className="about-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
