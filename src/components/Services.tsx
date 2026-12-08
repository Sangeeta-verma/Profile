import { ArrowRight, Code2, Layers, Plug, Server, Webhook, Wrench } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import type { ServiceItem } from '../types/portfolio';
import './Services.css';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  switch (iconName) {
    case 'code':
      return <Code2 size={22} />;
    case 'server':
      return <Server size={22} />;
    case 'layers':
      return <Layers size={22} />;
    case 'webhook':
      return <Webhook size={22} />;
    case 'plug':
      return <Plug size={22} />;
    case 'wrench':
      return <Wrench size={22} />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={`section services reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow--mint">Services</span>
          <h2 id="services-heading" className="section-title">
            How I help teams &amp; freelance clients ship software.
          </h2>
          <p className="section-subtitle">
            Flexible engagement options for new builds, API integrations, or ongoing improvements to
            your existing JavaScript and TypeScript products.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service) => (
            <article key={service.id} className={`service-card accent-${service.accent}`}>
              <div className="service-card__top">
                <div className="service-card__icon" aria-hidden="true">
                  {renderServiceIcon(service.iconName)}
                </div>
                <span className="service-card__hint">{service.deliverableHint}</span>
              </div>

              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>

              <a
                href="#contact"
                className="service-card__link"
                onClick={() => onSelectService(service.title)}
              >
                Discuss {service.title.split(' ')[0]} project
                <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
