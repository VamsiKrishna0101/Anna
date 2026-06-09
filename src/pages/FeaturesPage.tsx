import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { 
  Database, 
  Mail, 
  Scale, 
  Wallet, 
  Puzzle, 
  Users, 
  Check, 
  X, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';

// Feature data with real image URLs from manifest
const features = [
  {
    id: 'venue-database',
    icon: Database,
    title: 'Comprehensive Venue Database',
    description: 'Access 50,000+ vetted venues with AI-powered search and intelligent filtering. Find the perfect space based on capacity, amenities, location, and budget constraints.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxTYWFTJTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlJTIwZGFyayUyMG1vZGUlMjBtaW5pbWFsJTIwY2xlYW58ZW58MHwwfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    altText: 'Clean dark-mode interface showing comprehensive venue database with search and filtering',
    benefits: ['AI-powered semantic search', 'Real-time availability', '3D venue tours', 'Instant quote comparison']
  },
  {
    id: 'automated-outreach',
    icon: Mail,
    title: 'Automated Outreach',
    description: 'Deploy intelligent AI agents that handle initial contact, follow-ups, and responses. Never miss an opportunity with 24/7 automated communication.',
    image: 'https://images.unsplash.com/photo-1648134859211-4a1b57575f4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxlbWFpbCUyMGF1dG9tYXRpb24lMjB3b3JrZmxvdyUyMGludGVyZmFjZSUyMGRhcmslMjBtb2RlJTIwbWluaW1hbHxlbnwwfDB8fHwxNzgwOTczMjM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    altText: 'Clean dark-mode interface showing AI-powered automated outreach and communication workflow',
    benefits: ['Smart follow-up sequences', 'Multi-channel messaging', 'Response sentiment analysis', 'Personalized templates']
  },
  {
    id: 'negotiation',
    icon: Scale,
    title: 'AI-Assisted Negotiation',
    description: 'Let AI analyze market rates and negotiate optimal terms. Our agents secure better rates by leveraging historical data and real-time market intelligence.',
    image: 'https://images.pexels.com/photos/256502/pexels-photo-256502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    altText: 'Clean dark-mode interface showing AI-assisted rate negotiation and contract management',
    benefits: ['Market rate benchmarking', 'Automated counter-offers', 'Contract clause analysis', 'Deal scoring']
  },
  {
    id: 'budgeting',
    icon: Wallet,
    title: 'Real-Time Budget Tracking',
    description: 'Monitor spend across all vendors and categories with live dashboards. Get instant alerts when approaching limits and AI-powered recommendations for optimization.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBkYXJrJTIwbW9kZSUyMG1pbmltYWwlMjBjbGVhbnxlbnwwfDB8fHwxNzgwOTczMjM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    altText: 'Clean dark-mode interface showing real-time budget tracking and financial analytics',
    benefits: ['Live spend dashboards', 'Predictive cost modeling', 'Variance analysis', 'Automated reporting']
  },
  {
    id: 'integrations',
    icon: Puzzle,
    title: 'Seamless Integrations',
    description: 'Connect with your existing tools effortlessly. Native integrations with CRM, calendar, payment, and communication platforms keep everything in sync.',
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxpbnRlZ3JhdGlvbiUyMGh1YiUyMEFQSSUyMGNvbm5lY3Rpb25zJTIwaW50ZXJmYWNlJTIwZGFyayUyMG1vZGUlMjBtaW5pbWFsfGVufDB8MHx8fDE3ODA5NzMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    altText: 'Clean dark-mode interface showing seamless tool integrations and connected platform ecosystem',
    benefits: ['50+ native integrations', 'Custom API access', 'Webhook automation', 'Data synchronization']
  },
  {
    id: 'coordination',
    icon: Users,
    title: 'Centralized Coordination',
    description: 'Manage all stakeholders from a single command center. Real-time collaboration, task assignment, and progress tracking keep every event on schedule.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxwcm9qZWN0JTIwbWFuYWdlbWVudCUyMGRhc2hib2FyZCUyMGRhcmslMjBtb2RlJTIwbWluaW1hbCUyMGNsZWFufGVufDB8MHx8fDE3ODA5NzMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    altText: 'Clean dark-mode interface showing centralized event coordination and team management',
    benefits: ['Stakeholder dashboards', 'Task automation', 'Timeline management', 'Document collaboration']
  }
];

// Comparison table data
const comparisonFeatures = [
  { name: 'Venue Database Access', nowadays: '50,000+ venues', others: 'Limited selection' },
  { name: 'AI-Powered Search', nowadays: true, others: false },
  { name: 'Automated Outreach', nowadays: '24/7 AI agents', others: 'Manual only' },
  { name: 'Rate Negotiation', nowadays: 'AI-assisted', others: 'Manual' },
  { name: 'Real-Time Budget Tracking', nowadays: true, others: 'Spreadsheets' },
  { name: 'Native Integrations', nowadays: '50+ platforms', others: '5-10 platforms' },
  { name: 'Response Time', nowadays: '< 1 hour', others: '24-48 hours' },
  { name: 'Cost Savings', nowadays: 'Up to 30%', others: 'None' },
];

// Integration logos (using text-based representations for production)
const integrations = [
  { name: 'Salesforce', category: 'CRM' },
  { name: 'HubSpot', category: 'CRM' },
  { name: 'Stripe', category: 'Payments' },
  { name: 'Slack', category: 'Communication' },
  { name: 'Google Calendar', category: 'Calendar' },
  { name: 'Outlook', category: 'Calendar' },
  { name: 'Zoom', category: 'Video' },
  { name: 'Notion', category: 'Productivity' },
];

// FAQ data
const faqItems = [
  {
    id: 'faq-1',
    title: 'How does the AI venue search work?',
    content: 'Our AI understands natural language queries and semantic context. Describe your event needs in plain English—"outdoor venue for 200 people with AV equipment in Austin"—and get intelligent matches ranked by relevance, availability, and your historical preferences.'
  },
  {
    id: 'faq-2',
    title: 'Can I customize the automated outreach?',
    content: 'Absolutely. While our AI handles the heavy lifting, you maintain full control over messaging tone, follow-up cadence, and approval workflows. Set brand guidelines once, and every communication stays on-message.'
  },
  {
    id: 'faq-3',
    title: 'What integrations are supported?',
    content: 'We offer 50+ native integrations including Salesforce, HubSpot, Stripe, Slack, Google Workspace, Microsoft 365, and major calendar platforms. Our REST API and webhook support enable custom connections for enterprise needs.'
  },
  {
    id: 'faq-4',
    title: 'How secure is my event data?',
    content: 'Security is paramount. We employ SOC 2 Type II certified infrastructure, end-to-end encryption, role-based access controls, and regular penetration testing. Your data is never used to train our models without explicit consent.'
  },
  {
    id: 'faq-5',
    title: 'What kind of cost savings can I expect?',
    content: 'Customers typically see 15-30% reduction in venue costs through AI-powered negotiation and market rate analysis. Time savings are even more significant—teams report 40+ hours saved per event on administrative tasks.'
  }
];

// Feature Detail Card Component
interface FeatureDetailCardProps {
  feature: typeof features[0];
  index: number;
}

function FeatureDetailCard({ feature, index }: FeatureDetailCardProps): JSX.Element {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const Icon = feature.icon;
  const isReversed = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`feature-detail-card ${isReversed ? 'reversed' : ''}`}
    >
      <div className="feature-detail-content">
        <div className="feature-detail-icon">
          <Icon size={28} strokeWidth={1.5} />
        </div>
        <h3 className="feature-detail-title">{feature.title}</h3>
        <p className="feature-detail-description">{feature.description}</p>
        <ul className="feature-detail-benefits">
          {feature.benefits.map((benefit, i) => (
            <li key={i} className="feature-benefit-item">
              <Check size={16} className="benefit-check" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="feature-detail-image-wrapper">
        <img
          src={feature.image}
          alt={feature.altText}
          className="feature-detail-image"
          loading="lazy"
        />
        <div className="feature-image-overlay" />
      </div>
    </motion.div>
  );
}

// Comparison Table Component
function ComparisonTable(): JSX.Element {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6 }}
      className="comparison-section"
    >
      <h2 className="comparison-title">Why Teams Choose Nowadays</h2>
      <p className="comparison-subtitle">
        See how we stack up against traditional event management approaches
      </p>
      
      <div className="comparison-table-wrapper">
        <table className="comparison-table">
          <thead>
            <tr>
              <th className="feature-column">Feature</th>
              <th className="nowadays-column">Nowadays</th>
              <th className="others-column">Traditional Approach</th>
            </tr>
          </thead>
          <tbody>
            {comparisonFeatures.map((row, index) => (
              <tr key={index} className={index % 2 === 0 ? 'even-row' : 'odd-row'}>
                <td className="feature-cell">{row.name}</td>
                <td className="nowadays-cell">
                  {typeof row.nowadays === 'boolean' ? (
                    row.nowadays ? (
                      <Check size={20} className="check-icon" />
                    ) : (
                      <X size={20} className="x-icon" />
                    )
                  ) : (
                    <span className="nowadays-value">{row.nowadays}</span>
                  )}
                </td>
                <td className="others-cell">
                  {typeof row.others === 'boolean' ? (
                    row.others ? (
                      <Check size={20} className="check-icon-muted" />
                    ) : (
                      <X size={20} className="x-icon-muted" />
                    )
                  ) : (
                    <span className="others-value">{row.others}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

// Integrations Grid Component
function IntegrationsGrid(): JSX.Element {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6 }}
      className="integrations-section"
    >
      <h2 className="integrations-title">Seamless Integrations</h2>
      <p className="integrations-subtitle">
        Connect with the tools your team already uses
      </p>
      
      <div className="integrations-grid">
        {integrations.map((integration, index) => (
          <motion.div
            key={integration.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="integration-card"
          >
            <div className="integration-logo">
              <span className="integration-initial">{integration.name[0]}</span>
            </div>
            <div className="integration-info">
              <span className="integration-name">{integration.name}</span>
              <span className="integration-category">{integration.category}</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <p className="integrations-footer">
        Plus 40+ more integrations.{' '}
        <Link to="/contact" className="integrations-link">
          Contact us <ChevronRight size={14} />
        </Link>{' '}
        for custom enterprise connections.
      </p>
    </motion.div>
  );
}

// FAQ Section Component
function FAQSection(): JSX.Element {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6 }}
      className="faq-section"
    >
      <h2 className="faq-title">Frequently Asked Questions</h2>
      <p className="faq-subtitle">
        Everything you need to know about Nowadays
      </p>
      
      <div className="faq-accordion-wrapper">
        <Accordion items={faqItems} />
      </div>
    </motion.div>
  );
}

// Final CTA Component
function FinalCTA(): JSX.Element {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6 }}
      className="final-cta-section"
    >
      <div className="final-cta-content">
        <h2 className="final-cta-title">Ready to Transform Your Events?</h2>
        <p className="final-cta-description">
          Join hundreds of teams using AI to plan better events, faster.
        </p>
        <div className="final-cta-actions">
          <Button variant="primary" size="lg">
            <Link to="/contact">
              Start Free Trial <ArrowRight size={18} />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/contact">Schedule Demo</Link>
          </Button>
        </div>
      </div>
      <div className="final-cta-glow" />
    </motion.section>
  );
}

// Breadcrumb Component
function Breadcrumb(): JSX.Element {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link to="/" className="breadcrumb-link">
            Home
          </Link>
        </li>
        <li className="breadcrumb-separator" aria-hidden="true">
          <ChevronRight size={14} />
        </li>
        <li className="breadcrumb-item current" aria-current="page">
          Features
        </li>
      </ol>
    </nav>
  );
}

// Main Features Page Component
export default function FeaturesPage(): JSX.Element {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="features-page">
      {/* Page Header */}
      <section className="page-header-section">
        <div className="page-header-container">
          <Breadcrumb />
          <AnimatedSection>
            <h1 className="page-header-title">
              Powerful Features for{' '}
              <span className="text-gradient">Modern Event Teams</span>
            </h1>
            <p className="page-header-description">
              Everything you need to plan, execute, and optimize exceptional events—
              powered by intelligent AI agents that work around the clock.
            </p>
          </AnimatedSection>
        </div>
        <div className="page-header-glow" />
      </section>

      {/* Feature Detail Cards */}
      <section className="feature-details-section">
        <div className="feature-details-container">
          {features.map((feature, index) => (
            <FeatureDetailCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="comparison-section-wrapper">
        <div className="section-container">
          <ComparisonTable />
        </div>
      </section>

      {/* Integrations */}
      <section className="integrations-section-wrapper">
        <div className="section-container">
          <IntegrationsGrid />
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section-wrapper">
        <div className="section-container">
          <FAQSection />
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </main>
  );
}

// ============ STYLES ============
// These styles use CSS custom properties from variables.css
// and follow the project's design system

const styles = `
/* Features Page Styles */
.features-page {
  min-height: 100vh;
  background-color: var(--color-background);
  color: var(--color-text-primary);
}

/* Page Header */
.page-header-section {
  position: relative;
  padding: 8rem 0 6rem;
  overflow: hidden;
}

.page-header-container {
  max-width: var(--max-content-width, 1280px);
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
}

@media (max-width: 768px) {
  .page-header-section {
    padding: 6rem 1rem 4rem;
  }
  
  .page-header-container {
    padding: 0 1rem;
  }
}

.page-header-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, var(--color-primary-500) 0%, transparent 70%);
  opacity: 0.08;
  filter: blur(100px);
  pointer-events: none;
}

/* Breadcrumb */
.breadcrumb {
  margin-bottom: 2rem;
}

.breadcrumb-list {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.breadcrumb-item {
  display: flex;
  align-items: center;
}

.breadcrumb-link {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb-link:hover {
  color: var(--color-primary);
}

.breadcrumb-separator {
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
}

.breadcrumb-item.current {
  color: var(--color-text-primary);
  font-size: 0.875rem;
  font-weight: 500;
}

/* Page Header Content */
.page-header-title {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 600;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  max-width: 800px;
}

.text-gradient {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-300) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-header-description {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 640px;
}

/* Feature Details Section */
.feature-details-section {
  padding: 4rem 0;
}

.feature-details-container {
  max-width: var(--max-content-width, 1280px);
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  flex-direction: column;
  gap: 6rem;
}

@media (max-width: 768px) {
  .feature-details-container {
    padding: 0 1rem;
    gap: 4rem;
  }
}

/* Feature Detail Card */
.feature-detail-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.feature-detail-card.reversed {
  direction: rtl;
}

.feature-detail-card.reversed > * {
  direction: ltr;
}

@media (max-width: 968px) {
  .feature-detail-card {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .feature-detail-card.reversed {
    direction: ltr;
  }
}

.feature-detail-content {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.feature-detail-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--color-primary-500) 0%, var(--color-primary-600) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary-foreground);
}

.feature-detail-title {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-size: 1.875rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
}

.feature-detail-description {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0;
}

.feature-detail-benefits {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.feature-benefit-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9375rem;
  color: var(--color-text-primary);
}

.benefit-check {
  color: var(--color-primary);
  flex-shrink: 0;
}

/* Feature Image */
.feature-detail-image-wrapper {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 3 / 2;
  background-color: var(--color-surface);
}

.feature-detail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.feature-detail-card:hover .feature-detail-image {
  transform: scale(1.02);
}

.feature-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(10, 15, 30, 0.3) 100%);
  pointer-events: none;
}

/* Comparison Section */
.comparison-section-wrapper {
  padding: 6rem 0;
  background-color: var(--color-surface);
}

.section-container {
  max-width: var(--max-content-width, 1280px);
  margin: 0 auto;
  padding: 0 2rem;
}

@media (max-width: 768px) {
  .section-container {
    padding: 0 1rem;
  }
}

.comparison-section {
  text-align: center;
}

.comparison-title {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.75rem;
}

.comparison-subtitle {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-bottom: 3rem;
}

.comparison-table-wrapper {
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid var(--color-border);
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  min-width: 600px;
}

.comparison-table th {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 1rem 1.5rem;
  background-color: var(--color-surface-raised);
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);
}

.comparison-table td {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.comparison-table tr:last-child td {
  border-bottom: none;
}

.even-row {
  background-color: var(--color-surface);
}

.odd-row {
  background-color: var(--color-surface-raised);
}

.feature-column {
  width: 40%;
}

.nowadays-column {
  width: 30%;
  color: var(--color-primary);
}

.others-column {
  width: 30%;
  color: var(--color-text-secondary);
}

.nowadays-cell {
  color: var(--color-primary);
  font-weight: 500;
}

.others-cell {
  color: var(--color-text-secondary);
}

.check-icon {
  color: var(--color-primary);
}

.check-icon-muted {
  color: var(--color-success);
  opacity: 0.6;
}

.x-icon {
  color: var(--color-error);
}

.x-icon-muted {
  color: var(--color-text-disabled);
}

.nowadays-value {
  color: var(--color-primary);
  font-weight: 500;
}

.others-value {
  color: var(--color-text-secondary);
}

/* Integrations Section */
.integrations-section-wrapper {
  padding: 6rem 0;
}

.integrations-section {
  text-align: center;
}

.integrations-title {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.75rem;
}

.integrations-subtitle {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-bottom: 3rem;
}

.integrations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.integration-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  transition: all 0.2s ease;
}

.integration-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(14, 207, 177, 0.08);
}

.integration-logo {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--color-primary-500) 0%, var(--color-primary-700) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.integration-initial {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: white;
}

.integration-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
}

.integration-name {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text-primary);
}

.integration-category {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.integrations-footer {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
}

.integrations-link {
  color: var(--color-primary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  transition: color 0.2s ease;
}

.integrations-link:hover {
  color: var(--color-primary-hover);
}

/* FAQ Section */
.faq-section-wrapper {
  padding: 6rem 0;
  background-color: var(--color-surface);
}

.faq-section {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.faq-title {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 0.75rem;
}

.faq-subtitle {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-bottom: 3rem;
}

.faq-accordion-wrapper {
  text-align: left;
}

/* Final CTA */
.final-cta-section {
  position: relative;
  padding: 6rem 2rem;
  margin: 4rem auto;
  max-width: 1200px;
  border-radius: 24px;
  background: linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-raised) 100%);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

@media (max-width: 768px) {
  .final-cta-section {
    padding: 4rem 1.5rem;
    margin: 2rem 1rem;
    border-radius: 16px;
  }
}

.final-cta-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.final-cta-title {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 1rem;
}

.final-cta-description {
  font-family: var(--font-body, 'DM Sans', sans-serif);
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
  max-width: 480px;
  margin-left: auto;
  margin-right: auto;
}

.final-cta-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.final-cta-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, var(--color-primary-500) 0%, transparent 70%);
  opacity: 0.06;
  filter: blur(80px);
  pointer-events: none;
}
`;

// Inject styles into document
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);
}