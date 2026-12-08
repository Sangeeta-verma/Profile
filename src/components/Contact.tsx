import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

interface ContactProps {
  selectedService: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact({ selectedService }: ContactProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!selectedService) return;
    setMessage((prev) => {
      const prefix = `Hi, I'm interested in discussing ${selectedService}.`;
      if (prev.trim().startsWith(prefix)) return prev;
      return prev.trim() ? `${prefix}\n\n${prev}` : `${prefix} Here are a few details about my project:\n`;
    });
    setSubmitted(false);
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Please share a brief overview of your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          service: selectedService || undefined,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setSubmitError(
          payload.error || 'Could not send email right now. Please try opening your email app below.'
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Unable to reach the email server right now. Please open your email app below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    selectedService ? `Project Inquiry: ${selectedService}` : 'Freelance Project Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${name || '[Your Name]'}\nEmail: ${email || '[Your Email]'}\n\n${message}`
  )}`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`section contact reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact__wrapper">
          <div className="contact__info">
            <span className="eyebrow eyebrow--orange">Contact Me</span>
            <h2 id="contact-heading" className="section-title">
              Let&apos;s Work Together
            </h2>
            <p className="contact__lead">
              Looking for a dependable Full-Stack JavaScript Developer for a web application, REST
              API, or React Native project? Send a message or connect via any platform below.
            </p>

            <div className="contact__email-card">
              <div className="contact__email-top">
                <span className="contact__email-label">
                  <Mail size={16} aria-hidden="true" />
                  Direct Email
                </span>
                <button
                  type="button"
                  className="contact__copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="contact__email-value">
                {PERSONAL_INFO.email}
              </a>
            </div>

            <div className="contact__links" aria-label="Developer profiles">
              <a
                href={PERSONAL_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card accent-orange"
              >
                <span className="contact-link-card__icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <span className="contact-link-card__text">
                  <strong>LinkedIn Profile</strong>
                  <span>linkedin.com/in/sangeeta-verma-977b79201</span>
                </span>
                <ArrowUpRight size={16} className="contact-link-card__arrow" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card accent-yellow"
              >
                <span className="contact-link-card__icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <span className="contact-link-card__text">
                  <strong>GitHub Profile</strong>
                  <span>github.com/Sangeeta-verma</span>
                </span>
                <ArrowUpRight size={16} className="contact-link-card__arrow" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.contra}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card accent-mint"
              >
                <span className="contact-link-card__icon" aria-hidden="true">
                  <Sparkles size={18} />
                </span>
                <span className="contact-link-card__text">
                  <strong>Contra Profile</strong>
                  <span>contra.com/sangeeta_verma_4sg9djqe</span>
                </span>
                <ArrowUpRight size={16} className="contact-link-card__arrow" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card accent-orange"
              >
                <span className="contact-link-card__icon" aria-hidden="true">
                  <Briefcase size={18} />
                </span>
                <span className="contact-link-card__text">
                  <strong>Upwork Profile</strong>
                  <span>upwork.com/freelancers/~01e7e8557c4f63e329</span>
                </span>
                <ArrowUpRight size={16} className="contact-link-card__arrow" aria-hidden="true" />
              </a>
            </div>

            <div className="contact__meta-notes">
              <div className="contact__location-note">
                <MapPin size={16} aria-hidden="true" />
                <span>Based in {PERSONAL_INFO.locationPlaceholder}</span>
              </div>

              <div className="contact__freelance-note">
                <Globe size={16} aria-hidden="true" />
                <span>
                  Available for international freelance contracts on <strong>Contra</strong>,{' '}
                  <strong>Upwork</strong>, and <strong>LinkedIn</strong>.
                </span>
              </div>
            </div>
          </div>

          <div className="contact__form-panel">
            {submitted ? (
              <div className="contact__success" role="status">
                <div className="contact__success-icon" aria-hidden="true">
                  <Check size={24} />
                </div>
                <h3>Message Sent Successfully</h3>
                <p>
                  Thank you, <strong>{name}</strong>! Your message has been emailed to{' '}
                  <strong>{PERSONAL_INFO.email}</strong>. I&apos;ll review your details and get
                  back to you shortly.
                </p>
                <div className="contact__success-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError('');
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__header">
                  <h3>Start a Conversation</h3>
                  <p>Share your timeline, goals, or technical requirements.</p>
                </div>

                {selectedService && (
                  <div className="contact-form__topic">
                    Inquiry topic: <strong>{selectedService}</strong>
                  </div>
                )}

                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="e.g., Alex Morgan"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Project Details</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about the web app, API, or feature you'd like to build..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    required
                  />
                  {errors.message && (
                    <span id="contact-message-error" className="form-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {submitError && (
                  <div className="contact-form__alert" role="alert">
                    <AlertCircle size={17} aria-hidden="true" />
                    <div>
                      <p>{submitError}</p>
                      <div className="contact-form__fallback-links">
                        <a href={mailtoHref}>Open in Email App</a>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary contact-form__submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      Sending Email...
                      <Loader2 size={17} className="spin" />
                    </>
                  ) : (
                    <>
                      Let&apos;s Work Together
                      <Send size={17} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
