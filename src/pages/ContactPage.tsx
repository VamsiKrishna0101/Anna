import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Clock, ArrowRight, HelpCircle } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { Accordion } from '@/components/ui/Accordion';
import { AnimatedSection } from '@/components/AnimatedSection';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How quickly can I get started with Nowadays?',
    answer: 'Most teams are up and running within 24 hours. Our onboarding includes a dedicated implementation specialist who helps configure your workspace, import existing venue data, and train your team on the platform.',
  },
  {
    id: 'faq-2',
    question: 'Do you offer custom integrations with our existing tools?',
    answer: 'Yes, we offer native integrations with major CRM, calendar, and communication platforms. For enterprise customers, we also provide custom API access and dedicated integration support to connect with proprietary systems.',
  },
  {
    id: 'faq-3',
    question: 'What kind of support do you provide?',
    answer: 'All plans include email support with 24-hour response times. Professional plans add live chat support, while Enterprise customers receive dedicated account managers, priority phone support, and custom SLA guarantees.',
  },
  {
    id: 'faq-4',
    question: 'Is my event and venue data secure?',
    answer: 'Absolutely. We employ enterprise-grade encryption, SOC 2 Type II compliance, and regular third-party security audits. Your data is stored in isolated environments with strict access controls and automatic backups.',
  },
  {
    id: 'faq-5',
    question: 'Can I try Nowadays before committing?',
    answer: 'Yes, we offer a 14-day free trial with full access to all Professional features. No credit card required. Our team can also provide a personalized demo tailored to your specific use case.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function ContactPage(): JSX.Element {
  const [headerRef, headerInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [formSectionRef, formSectionInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [faqRef] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const handleFaqToggle = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <main className="contact-page">
      {/* Page Header */}
      <section className="page-header" ref={headerRef}>
        <div className="page-header__container">
          <motion.div
            className="page-header__content"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="page-header__badge">
              <Clock size={14} />
              <span>Average response time: 2 hours</span>
            </div>
            <h1 className="page-header__title">Get in Touch</h1>
            <p className="page-header__subtitle">
              Ready to transform your event marketing? Our team is here to help you 
              discover how Nowadays can streamline your workflow and maximize your impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section - Two Column Layout */}
      <section className="contact-section" ref={formSectionRef}>
        <div className="contact-section__container">
          <motion.div
            className="contact-section__grid"
            variants={containerVariants}
            initial="hidden"
            animate={formSectionInView ? 'visible' : 'hidden'}
          >
            {/* Left Column - Contact Form */}
            <motion.div className="contact-section__form-column" variants={itemVariants}>
              <div className="contact-form-wrapper">
                <h2 className="contact-form-wrapper__title">Send us a message</h2>
                <p className="contact-form-wrapper__description">
                  Fill out the form below and we'll get back to you within 2 business hours.
                </p>
                <ContactForm />
              </div>
            </motion.div>

            {/* Right Column - Contact Info */}
            <motion.div className="contact-section__info-column" variants={itemVariants}>
              {/* Email Card */}
              <div className="contact-info-card">
                <div className="contact-info-card__icon">
                  <Mail size={24} />
                </div>
                <div className="contact-info-card__content">
                  <h3 className="contact-info-card__title">Email us directly</h3>
                  <a 
                    href="mailto:hello@nowadays.ai" 
                    className="contact-info-card__link"
                  >
                    hello@nowadays.ai
                  </a>
                  <p className="contact-info-card__description">
                    For general inquiries and partnership opportunities
                  </p>
                </div>
              </div>

              {/* Office Locations */}
              <div className="contact-info-card contact-info-card--locations">
                <div className="contact-info-card__icon">
                  <MapPin size={24} />
                </div>
                <div className="contact-info-card__content">
                  <h3 className="contact-info-card__title">Our Offices</h3>
                  
                  <div className="location-list">
                    <div className="location-item">
                      <h4 className="location-item__city">San Francisco</h4>
                      <p className="location-item__address">
                        123 Market Street, Suite 400<br />
                        San Francisco, CA 94105
                      </p>
                    </div>
                    
                    <div className="location-item">
                      <h4 className="location-item__city">New York</h4>
                      <p className="location-item__address">
                        456 Broadway, Floor 12<br />
                        New York, NY 10013
                      </p>
                    </div>
                    
                    <div className="location-item">
                      <h4 className="location-item__city">London</h4>
                      <p className="location-item__address">
                        78 Shoreditch High Street<br />
                        London, E1 6PQ, UK
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Response Promise */}
              <div className="response-promise">
                <div className="response-promise__icon">
                  <Clock size={20} />
                </div>
                <div className="response-promise__content">
                  <h4 className="response-promise__title">Fast Response Guaranteed</h4>
                  <p className="response-promise__text">
                    We respond to all inquiries within 2 business hours during weekdays. 
                    For urgent matters, enterprise customers have access to 24/7 priority support.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" ref={faqRef}>
        <div className="faq-section__container">
          <AnimatedSection className="faq-section__header">
            <div className="faq-section__badge">
              <HelpCircle size={16} />
              <span>Common Questions</span>
            </div>
            <h2 className="faq-section__title">Frequently Asked Questions</h2>
            <p className="faq-section__subtitle">
              Everything you need to know about getting started with Nowadays.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="faq-accordion">
              {faqItems.map((item, index) => (
                <Accordion
                  key={item.id}
                  title={item.question}
                  isOpen={openFaqId === item.id}
                  onToggle={() => handleFaqToggle(item.id)}
                  className={index === faqItems.length - 1 ? 'faq-accordion__item--last' : ''}
                >
                  <p className="faq-accordion__answer">{item.answer}</p>
                </Accordion>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="faq-section__cta">
            <p className="faq-section__cta-text">Still have questions?</p>
            <a href="mailto:hello@nowadays.ai" className="faq-section__cta-link">
              Contact our team
              <ArrowRight size={16} />
            </a>
          </AnimatedSection>
        </div>
      </section>

      <style>{`
        .contact-page {
          min-height: 100vh;
          background-color: var(--color-background);
        }

        /* Page Header */
        .page-header {
          position: relative;
          padding-block: var(--section-spacing-mobile);
          overflow: hidden;
        }

        @media (min-width: 768px) {
          .page-header {
            padding-block: var(--section-spacing-tablet);
          }
        }

        @media (min-width: 1024px) {
          .page-header {
            padding-block: var(--section-spacing-desktop);
          }
        }

        @media (min-width: 1280px) {
          .page-header {
            padding-block: var(--section-spacing-large);
          }
        }

        .page-header::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse 80% 50% at 50% -20%,
            var(--color-primary-light) 0%,
            transparent 50%
          );
          opacity: 0.3;
          pointer-events: none;
        }

        .page-header__container {
          width: 100%;
          max-width: var(--max-content-width);
          margin: 0 auto;
          padding-inline: var(--page-padding-mobile);
          position: relative;
          z-index: 1;
        }

        @media (min-width: 768px) {
          .page-header__container {
            padding-inline: var(--page-padding-tablet);
          }
        }

        @media (min-width: 1024px) {
          .page-header__container {
            padding-inline: var(--page-padding-desktop);
          }
        }

        @media (min-width: 1280px) {
          .page-header__container {
            padding-inline: var(--page-padding-large);
          }
        }

        .page-header__content {
          text-align: center;
          max-width: 768px;
          margin: 0 auto;
        }

        .page-header__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background-color: var(--color-primary-light);
          border: 1px solid var(--color-primary);
          border-radius: 9999px;
          color: var(--color-primary);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.5rem;
        }

        .page-header__title {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 600;
          color: var(--color-text-primary);
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        @media (min-width: 768px) {
          .page-header__title {
            font-size: 3.5rem;
          }
        }

        @media (min-width: 1024px) {
          .page-header__title {
            font-size: 4rem;
          }
        }

        .page-header__subtitle {
          font-family: var(--font-body);
          font-size: 1.125rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .page-header__subtitle {
            font-size: 1.25rem;
          }
        }

        /* Contact Section */
        .contact-section {
          padding-block: var(--section-spacing-mobile);
          border-top: 1px solid var(--color-border);
        }

        @media (min-width: 768px) {
          .contact-section {
            padding-block: var(--section-spacing-tablet);
          }
        }

        @media (min-width: 1024px) {
          .contact-section {
            padding-block: var(--section-spacing-desktop);
          }
        }

        @media (min-width: 1280px) {
          .contact-section {
            padding-block: var(--section-spacing-large);
          }
        }

        .contact-section__container {
          width: 100%;
          max-width: var(--max-content-width);
          margin: 0 auto;
          padding-inline: var(--page-padding-mobile);
        }

        @media (min-width: 768px) {
          .contact-section__container {
            padding-inline: var(--page-padding-tablet);
          }
        }

        @media (min-width: 1024px) {
          .contact-section__container {
            padding-inline: var(--page-padding-desktop);
          }
        }

        @media (min-width: 1280px) {
          .contact-section__container {
            padding-inline: var(--page-padding-large);
          }
        }

        .contact-section__grid {
          display: grid;
          gap: 3rem;
        }

        @media (min-width: 1024px) {
          .contact-section__grid {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
          }
        }

        @media (min-width: 1280px) {
          .contact-section__grid {
            gap: 6rem;
          }
        }

        /* Form Column */
        .contact-form-wrapper {
          background-color: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 1rem;
          padding: 1.5rem;
        }

        @media (min-width: 768px) {
          .contact-form-wrapper {
            padding: 2rem;
          }
        }

        @media (min-width: 1024px) {
          .contact-form-wrapper {
            padding: 2.5rem;
          }
        }

        .contact-form-wrapper__title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 0.5rem;
        }

        @media (min-width: 768px) {
          .contact-form-wrapper__title {
            font-size: 1.75rem;
          }
        }

        .contact-form-wrapper__description {
          font-family: var(--font-body);
          font-size: 0.9375rem;
          color: var(--color-text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        @media (min-width: 768px) {
          .contact-form-wrapper__description {
            font-size: 1rem;
            margin-bottom: 2rem;
          }
        }

        /* Info Column */
        .contact-section__info-column {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .contact-section__info-column {
            gap: 2rem;
          }
        }

        .contact-info-card {
          display: flex;
          gap: 1rem;
          padding: 1.5rem;
          background-color: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 1rem;
          transition: all 0.2s ease;
        }

        @media (min-width: 768px) {
          .contact-info-card {
            gap: 1.25rem;
            padding: 2rem;
          }
        }

        .contact-info-card:hover {
          border-color: var(--color-border-focus);
          box-shadow: 0 4px 20px rgba(14, 207, 177, 0.08);
        }

        .contact-info-card__icon {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--color-primary-light);
          border-radius: 0.75rem;
          color: var(--color-primary);
        }

        @media (min-width: 768px) {
          .contact-info-card__icon {
            width: 56px;
            height: 56px;
          }
        }

        .contact-info-card__content {
          flex: 1;
          min-width: 0;
        }

        .contact-info-card__title {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 0.5rem;
        }

        @media (min-width: 768px) {
          .contact-info-card__title {
            font-size: 1.25rem;
          }
        }

        .contact-info-card__link {
          display: inline-block;
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 500;
          color: var(--color-primary);
          text-decoration: none;
          margin-bottom: 0.5rem;
          transition: color 0.2s ease;
        }

        .contact-info-card__link:hover {
          color: var(--color-primary-hover);
        }

        .contact-info-card__description {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          line-height: 1.5;
        }

        /* Locations */
        .location-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-top: 1rem;
        }

        .location-item__city {
          font-family: var(--font-body);
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 0.25rem;
        }

        .location-item__address {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
        }

        /* Response Promise */
        .response-promise {
          display: flex;
          gap: 1rem;
          padding: 1.25rem;
          background: linear-gradient(
            135deg,
            var(--color-primary-light) 0%,
            rgba(14, 207, 177, 0.05) 100%
          );
          border: 1px solid var(--color-primary);
          border-radius: 1rem;
        }

        @media (min-width: 768px) {
          .response-promise {
            gap: 1.25rem;
            padding: 1.5rem;
          }
        }

        .response-promise__icon {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--color-primary);
          border-radius: 0.625rem;
          color: var(--color-text-inverse);
        }

        .response-promise__title {
          font-family: var(--font-body);
          font-size: 0.9375rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 0.375rem;
        }

        .response-promise__text {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          line-height: 1.5;
        }

        /* FAQ Section */
        .faq-section {
          padding-block: var(--section-spacing-mobile);
          border-top: 1px solid var(--color-border);
        }

        @media (min-width: 768px) {
          .faq-section {
            padding-block: var(--section-spacing-tablet);
          }
        }

        @media (min-width: 1024px) {
          .faq-section {
            padding-block: var(--section-spacing-desktop);
          }
        }

        @media (min-width: 1280px) {
          .faq-section {
            padding-block: var(--section-spacing-large);
          }
        }

        .faq-section__container {
          width: 100%;
          max-width: 800px;
          margin: 0 auto;
          padding-inline: var(--page-padding-mobile);
        }

        @media (min-width: 768px) {
          .faq-section__container {
            padding-inline: var(--page-padding-tablet);
          }
        }

        @media (min-width: 1024px) {
          .faq-section__container {
            padding-inline: var(--page-padding-desktop);
          }
        }

        .faq-section__header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        @media (min-width: 768px) {
          .faq-section__header {
            margin-bottom: 3rem;
          }
        }

        .faq-section__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background-color: var(--color-surface-raised);
          border: 1px solid var(--color-border);
          border-radius: 9999px;
          color: var(--color-text-secondary);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1rem;
        }

        .faq-section__title {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 0.75rem;
        }

        @media (min-width: 768px) {
          .faq-section__title {
            font-size: 2.25rem;
          }
        }

        .faq-section__subtitle {
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-text-secondary);
          line-height: 1.6;
        }

        @media (min-width: 768px) {
          .faq-section__subtitle {
            font-size: 1.125rem;
          }
        }

        .faq-accordion {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .faq-accordion__answer {
          font-family: var(--font-body);
          font-size: 0.9375rem;
          color: var(--color-text-secondary);
          line-height: 1.7;
          padding-top: 0.75rem;
        }

        .faq-section__cta {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          margin-top: 2.5rem;
          padding-top: 2.5rem;
          border-top: 1px solid var(--color-border);
        }

        @media (min-width: 768px) {
          .faq-section__cta {
            flex-direction: row;
            justify-content: center;
            gap: 0.75rem;
            margin-top: 3rem;
            padding-top: 3rem;
          }
        }

        .faq-section__cta-text {
          font-family: var(--font-body);
          font-size: 0.9375rem;
          color: var(--color-text-secondary);
        }

        .faq-section__cta-link {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          font-family: var(--font-body);
          font-size: 0.9375rem;
          font-weight: 500;
          color: var(--color-primary);
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .faq-section__cta-link:hover {
          color: var(--color-primary-hover);
          gap: 0.5rem;
        }
      `}</style>
    </main>
  );
}
