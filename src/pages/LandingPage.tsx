import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Shield, BarChart3, Users, MessageSquare, ChevronRight } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { GlowCard } from '@/components/GlowCard';
import { PricingCard } from '@/components/PricingCard';
import { Button } from '@/components/ui/Button';

// Animation variants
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
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Feature data
const features = [
  {
    id: 'venue-database',
    title: 'Comprehensive Venue Database',
    description: 'Access 10,000+ vetted venues with detailed specs, availability, and pricing data powered by AI.',
    image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhdGElMjB2aXN1YWxpemF0aW9uJTIwbWluaW1hbCUyMGRhcmslMjBibHVlJTIwbm9kZXMlMjBuZXR3b3JrfGVufDB8MHx8fDE3ODA5NzMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Users,
  },
  {
    id: 'automated-outreach',
    title: 'Automated Outreach',
    description: 'AI agents handle initial contact, follow-ups, and scheduling with personalized messaging at scale.',
    image: 'https://images.unsplash.com/photo-1758073519996-6d3c63b4922c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGF1dG9tYXRpb24lMjB3b3JrZmxvdyUyMG1pbmltYWwlMjBkYXJrJTIwdGVhbSUyMGFycm93cyUyMGZsb3d8ZW58MHwwfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    icon: MessageSquare,
  },
  {
    id: 'negotiation',
    title: 'AI-Assisted Negotiation',
    description: 'Get optimal rates with intelligent negotiation agents that analyze market data and vendor history.',
    image: 'https://images.unsplash.com/photo-1768839722927-df0ef3188f6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG5lZ290aWF0aW9uJTIwYmFsYW5jZSUyMHNjYWxlJTIwbWluaW1hbCUyMGRhcmslMjBwcm9mZXNzaW9uYWx8ZW58MHwwfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Shield,
  },
  {
    id: 'budgeting',
    title: 'Real-Time Budgeting',
    description: 'Track every dollar with live budget dashboards, automated alerts, and predictive spend analysis.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGZpbmFuY2lhbCUyMGRhc2hib2FyZCUyMG1pbmltYWwlMjBkYXJrJTIwdGVhbSUyMGNoYXJ0fGVufDB8MHx8fDE3ODA5NzMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    icon: BarChart3,
  },
  {
    id: 'integrations',
    title: 'Seamless Integrations',
    description: 'Connect your existing tools—Slack, Salesforce, HubSpot, and 50+ more—with native integrations.',
    image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMEFQSSUyMGludGVncmF0aW9uJTIwbWluaW1hbCUyMGRhcmslMjBjb25uZWN0ZWQlMjBub2Rlc3xlbnwwfDB8fHwxNzgwOTczMjM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Zap,
  },
  {
    id: 'coordination',
    title: 'Centralized Coordination',
    description: 'One command center for your entire event—vendors, timelines, tasks, and team collaboration.',
    image: 'https://images.unsplash.com/photo-1639322537138-5e513100b36e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvb3JkaW5hdGlvbiUyMGh1YiUyMG1pbmltYWwlMjBkYXJrJTIwY2VudHJhbCUyMG5vZGUlMjBuZXR3b3JrfGVufDB8MHx8fDE3ODA5NzMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Sparkles,
  },
];

// Testimonials data
const testimonials = [
  {
    id: 1,
    quote: "Nowadays cut our event planning time by 70%. The AI agents handle the tedious outreach while we focus on strategy.",
    author: "Sarah Chen",
    role: "VP of Marketing",
    company: "TechCorp",
    image: "https://images.unsplash.com/photo-1681500920181-0aff411f8cab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzJTIwd29tYW4lMjBuZXV0cmFsJTIwYmFja2dyb3VuZCUyMGNvbmZpZGVudHxlbnwwfDJ8fHwxNzgwOTczMjM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    quote: "We scaled from 12 to 150 events per year without adding headcount. The platform pays for itself in vendor savings alone.",
    author: "Marcus Williams",
    role: "Director of Events",
    company: "GrowthLabs",
    image: "https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzJTIwbWFuJTIwbmV1dHJhbCUyMGJhY2tncm91bmQlMjBjb25maWRlbnR8ZW58MHwyfHx8MTc4MDk3MzIzNXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    quote: "The negotiation AI saved us $340K in our first quarter. It's like having a team of expert buyers working 24/7.",
    author: "Elena Rodriguez",
    role: "CFO",
    company: "ScaleUp Inc",
    image: "https://images.unsplash.com/photo-1699899657675-1003c7d28f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzJTIwcGVyc29uJTIwZGl2ZXJzZSUyMG5ldXRyYWwlMjBiYWNrZ3JvdW5kJTIwY29uZmlkZW50fGVufDB8Mnx8fDE3ODA5NzMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

// Pricing tiers
const pricingTiers = [
  {
    id: 'starter',
    name: 'Starter',
    price: 499,
    description: 'Perfect for teams running up to 10 events per year',
    features: [
      'Up to 10 events/year',
      '5 AI agent workflows',
      'Basic venue database access',
      'Email support',
      'Standard integrations',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 1299,
    description: 'For scaling teams managing 50+ annual events',
    features: [
      'Up to 50 events/year',
      'Unlimited AI workflows',
      'Full venue database access',
      'Priority support',
      'Advanced integrations',
      'Custom reporting',
      'Dedicated onboarding',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    description: 'Custom solutions for high-volume event programs',
    features: [
      'Unlimited events',
      'Custom AI training',
      'White-label options',
      '24/7 dedicated support',
      'SLA guarantees',
      'On-premise deployment',
      'Executive business reviews',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

// How it works steps
const steps = [
  {
    number: '01',
    title: 'Connect Your Goals',
    description: 'Tell our AI what you need—event type, budget, timeline, and preferences.',
  },
  {
    number: '02',
    title: 'AI Agents Activate',
    description: 'Specialized agents scout venues, reach out to vendors, and negotiate rates.',
  },
  {
    number: '03',
    title: 'Review & Approve',
    description: 'Get curated options with AI-generated recommendations and book with one click.',
  },
  {
    number: '04',
    title: 'Execute Flawlessly',
    description: 'Real-time coordination, budget tracking, and team collaboration until event day.',
  },
];

// Logo bar companies
const companies = [
  { name: 'Stripe', logo: 'stripe' },
  { name: 'Notion', logo: 'notion' },
  { name: 'Linear', logo: 'linear' },
  { name: 'Vercel', logo: 'vercel' },
  { name: 'Figma', logo: 'figma' },
];

// Stats for Built by Forge section
const stats = [
  { value: '10K+', label: 'Venues in Database' },
  { value: '$47M', label: 'Negotiated Savings' },
  { value: '340%', label: 'Faster Planning' },
  { value: '99.7%', label: 'Uptime SLA' },
];

// ============ SUB-COMPONENTS ============

function HeroSection(): JSX.Element {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  return (
    <section
      ref={ref}
      className="landing-hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-16) var(--space-4)',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(14, 207, 177, 0.15), transparent)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(14, 207, 177, 0.08), transparent)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '900px',
          textAlign: 'center',
          margin: '0 auto',
        }}
      >
        {/* YC Badge */}
        <motion.div variants={itemVariants} style={{ marginBottom: 'var(--space-6)' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: 'var(--space-2) var(--space-4)',
              background: 'rgba(14, 207, 177, 0.1)',
              border: '1px solid rgba(14, 207, 177, 0.2)',
              borderRadius: '9999px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 500,
              color: 'var(--color-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            <Sparkles size={14} />
            Backed by Y Combinator
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 600,
            lineHeight: 1.1,
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-6)',
          }}
        >
          AI Agents That Plan
          <br />
          <span style={{ color: 'var(--color-primary)' }}>Enterprise Events</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1.125rem, 2vw, 1.375rem)',
            lineHeight: 1.6,
            color: 'var(--color-text-secondary)',
            maxWidth: '640px',
            margin: '0 auto var(--space-8)',
          }}
        >
          Nowadays automates venue sourcing, vendor outreach, and budget management—so your team can focus on what matters.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--space-4)',
            marginBottom: 'var(--space-12)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', justifyContent: 'center' }}>
            <Button size="lg" variant="primary">
              Start Free Trial
              <ArrowRight size={18} />
            </Button>
            <Button size="lg" variant="secondary">
              Watch Demo
            </Button>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              color: 'var(--color-text-disabled)',
            }}
          >
            No credit card required • 14-day free trial
          </p>
        </motion.div>

        {/* Hero visual */}
        <motion.div
          variants={itemVariants}
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
            background: 'var(--color-surface)',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1674027444485-cec3da58eef4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxBSSUyMG5ldXJhbCUyMG5ldHdvcmslMjBtaW5pbWFsJTIwZGFyayUyMGFic3RyYWN0JTIwbm9kZXMlMjBjb25uZWN0ZWR8ZW58MHwwfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Technical visualization of AI agent pipeline with interconnected processing nodes"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, var(--color-background) 0%, transparent 30%)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

function LogoBarSection(): JSX.Element {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <AnimatedSection className="landing-logos" style={{ paddingBlock: 'var(--space-16)' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--color-text-disabled)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          Trusted by leading companies
        </p>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 'var(--space-8) var(--space-12)',
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        {companies.map((company, index) => (
          <motion.div
            key={company.name}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '40px',
              filter: hoveredIndex === index ? 'grayscale(0)' : 'grayscale(1)',
              opacity: hoveredIndex === index ? 1 : 0.5,
              transition: 'all 0.3s ease',
              cursor: 'default',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 600,
                color: hoveredIndex === index ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              }}
            >
              {company.name}
            </span>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}

function HowItWorksSection(): JSX.Element {
  return (
    <AnimatedSection className="landing-how-it-works" style={{ paddingBlock: 'var(--space-20)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 var(--space-4)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-4)',
            }}
          >
            How It Works
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.125rem',
              color: 'var(--color-text-secondary)',
              maxWidth: '560px',
              margin: '0 auto',
            }}
          >
            Four steps from concept to flawless execution
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                position: 'relative',
                padding: 'var(--space-8)',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--color-primary)',
                  marginBottom: 'var(--space-4)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                Step {step.number}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  marginBottom: 'var(--space-3)',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9375rem',
                  lineHeight: 1.6,
                  color: 'var(--color-text-secondary)',
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function FeaturesGridSection(): JSX.Element {
  return (
    <AnimatedSection id="features" className="landing-features" style={{ paddingBlock: 'var(--space-20)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 var(--space-4)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-4)',
            }}
          >
            Everything You Need
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.125rem',
              color: 'var(--color-text-secondary)',
              maxWidth: '560px',
              margin: '0 auto',
            }}
          >
            Six powerful modules, one unified platform
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          {features.map((feature, index) => (
            <GlowCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              image={feature.image}
              icon={feature.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function TestimonialsSection(): JSX.Element {
  return (
    <AnimatedSection id="testimonials" className="landing-testimonials" style={{ paddingBlock: 'var(--space-20)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 var(--space-4)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-4)',
            }}
          >
            Loved by Event Teams
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.125rem',
              color: 'var(--color-text-secondary)',
            }}
          >
            See what industry leaders are saying
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              style={{
                padding: 'var(--space-8)',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
              }}
            >
              <div style={{ marginBottom: 'var(--space-6)' }}>
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    style={{
                      color: 'var(--color-primary)',
                      marginRight: 'var(--space-1)',
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <blockquote
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.0625rem',
                  lineHeight: 1.7,
                  color: 'var(--color-text-primary)',
                  marginBottom: 'var(--space-6)',
                  fontStyle: 'italic',
                }}
              >
                "{testimonial.quote}"
              </blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                <img
                  src={testimonial.image}
                  alt={`Professional headshot of ${testimonial.author}`}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                  }}
                />
                <div>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {testimonial.author}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8125rem',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function PricingSection(): JSX.Element {
  return (
    <AnimatedSection id="pricing" className="landing-pricing" style={{ paddingBlock: 'var(--space-20)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 var(--space-4)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-16)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-4)',
            }}
          >
            Simple, Transparent Pricing
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.125rem',
              color: 'var(--color-text-secondary)',
              maxWidth: '560px',
              margin: '0 auto',
            }}
          >
            Start free, scale as you grow. No hidden fees.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--space-6)',
            alignItems: 'stretch',
          }}
        >
          {pricingTiers.map((tier, index) => (
            <PricingCard
              key={tier.id}
              name={tier.name}
              price={tier.price}
              description={tier.description}
              features={tier.features}
              cta={tier.cta}
              popular={tier.popular}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function BuiltByForgeSection(): JSX.Element {
  return (
    <AnimatedSection className="landing-built-by-forge" style={{ paddingBlock: 'var(--space-20)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 var(--space-4)' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: 'var(--space-12)',
            alignItems: 'center',
          }}
        >
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1674027444485-cec3da58eef4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxBSSUyMG5ldXJhbCUyMG5ldHdvcmslMjBtaW5pbWFsJTIwZGFyayUyMGFic3RyYWN0JTIwbm9kZXMlMjBjb25uZWN0ZWR8ZW58MHwwfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Technical visualization of AI agent pipeline with interconnected processing nodes"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(14, 207, 177, 0.1) 0%, transparent 50%)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-4)',
                background: 'rgba(14, 207, 177, 0.1)',
                border: '1px solid rgba(14, 207, 177, 0.2)',
                borderRadius: '9999px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'var(--color-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 'var(--space-6)',
              }}
            >
              <Zap size={14} />
              Built by Forge
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: 'var(--space-4)',
                lineHeight: 1.2,
              }}
            >
              Engineered for Scale, Designed for Humans
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.0625rem',
                lineHeight: 1.7,
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-8)',
              }}
            >
              Our AI agent pipeline processes millions of data points to deliver insights that would take a team of analysts weeks to compile. Built on modern infrastructure with enterprise-grade security.
            </p>

            {/* Stats grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 'var(--space-6)',
              }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2rem',
                      fontWeight: 600,
                      color: 'var(--color-primary)',
                      marginBottom: 'var(--space-1)',
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function FinalCTASection(): JSX.Element {
  return (
    <AnimatedSection className="landing-final-cta" style={{ paddingBlock: 'var(--space-24)' }}>
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: '0 var(--space-4)',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-6)',
              lineHeight: 1.15,
            }}
          >
            Ready to Transform Your Events?
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.25rem',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--space-8)',
              maxWidth: '560px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Join hundreds of teams using Nowadays to plan better events in less time.
          </p>

          <Button size="xl" variant="primary" style={{ marginBottom: 'var(--space-6)' }}>
            Get Started Free
            <ChevronRight size={20} />
          </Button>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 'var(--space-6)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              color: 'var(--color-text-disabled)',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Shield size={16} style={{ color: 'var(--color-primary)' }} />
              SOC 2 Type II
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Users size={16} style={{ color: 'var(--color-primary)' }} />
              500+ Teams
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
              4.9/5 Rating
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

// ============ MAIN COMPONENT ============

export default function LandingPage(): JSX.Element {
  return (
    <main className="landing-page" style={{ minHeight: '100vh' }}>
      <HeroSection />
      <LogoBarSection />
      <HowItWorksSection />
      <FeaturesGridSection />
      <TestimonialsSection />
      <PricingSection />
      <BuiltByForgeSection />
      <FinalCTASection />
    </main>
  );
}
