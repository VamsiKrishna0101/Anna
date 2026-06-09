import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';
import { GlowCard } from '@/components/GlowCard';

// Image URLs from manifest
const TEAM_HEADER_IMAGE = 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFsJTIwdGVhbSUyMG1vZGVybiUyMG9mZmljZSUyMGNvbGxhYm9yYXRpb24lMjB3YXJtJTIwbGlnaHRpbmd8ZW58MHwwfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080';

const TEAM_MEMBERS = [
  {
    id: 'founder-01',
    name: 'Sarah Chen',
    role: 'Co-Founder & CEO',
    image: 'https://images.unsplash.com/photo-1740619163910-6d56e65aac87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwZm91bmRlciUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsJTIwbmV1dHJhbCUyMGJhY2tncm91bmQlMjBjb25maWRlbnR8ZW58MHwyfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Former product lead at Stripe. Built payment systems processing $50B+ annually. MIT Computer Science.',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: 'founder-02',
    name: 'Marcus Williams',
    role: 'Co-Founder & CTO',
    image: 'https://images.unsplash.com/photo-1718209881006-f6e313e2e109?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwZm91bmRlciUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsJTIwbmV1dHJhbCUyMGJhY2tncm91bmQlMjBjb25maWRlbnQlMjBkaXZlcnNlfGVufDB8Mnx8fDE3ODA5NzMyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Ex-Google Brain researcher. Published 15+ papers on transformer architectures. Stanford PhD.',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: 'member-03',
    name: 'Elena Rodriguez',
    role: 'Head of Engineering',
    image: 'https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXQlMjBuZXV0cmFsJTIwYmFja2dyb3VuZCUyMGNvbmZpZGVudHxlbnwwfDJ8fHwxNzgwOTczMjM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Scaled systems at Netflix serving 200M+ users. Expert in distributed systems and ML infrastructure.',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    id: 'member-04',
    name: 'James Park',
    role: 'Head of Customer Success',
    image: 'https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5Njg4MDV8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXQlMjBuZXV0cmFsJTIwYmFja2dyb3VuZCUyMGNvbmZpZGVudCUyMGRpdmVyc2V8ZW58MHwyfHx8MTc4MDk3MzIzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    bio: 'Led enterprise sales at Salesforce. Closed $100M+ in ARR. Deep expertise in event tech.',
    social: { linkedin: '#', twitter: '#' },
  },
];

const MILESTONES = [
  {
    year: '2022',
    title: 'Founded in San Francisco',
    description: 'Sarah and Marcus left their roles at Stripe and Google Brain to solve the event marketing crisis they witnessed firsthand.',
  },
  {
    year: '2023',
    title: 'Y Combinator S23',
    description: 'Selected for YC\'s Summer 2023 batch. Built the first AI agent capable of autonomous venue outreach and negotiation.',
  },
  {
    year: '2023',
    title: 'First Enterprise Customer',
    description: 'Signed Fortune 500 company processing 500+ events annually. Reduced their event marketing overhead by 73%.',
  },
  {
    year: '2024',
    title: '$2M Seed Round',
    description: 'Raised from top-tier investors including Andreessen Horowitz and the founders of Eventbrite.',
  },
  {
    year: '2024',
    title: '10,000 Events Automated',
    description: 'Our AI agents have now handled over ten thousand events, saving customers 50,000+ hours of manual work.',
  },
];

const PRESS_LOGOS = [
  { name: 'TechCrunch', initials: 'TC' },
  { name: 'Forbes', initials: 'F' },
  { name: 'The Information', initials: 'TI' },
  { name: 'VentureBeat', initials: 'VB' },
  { name: 'Sifted', initials: 'S' },
];

// ============ SUB-COMPONENTS ============

interface TimelineItemProps {
  milestone: typeof MILESTONES[0];
  index: number;
  isLast: boolean;
}

function TimelineItem({ milestone, index, isLast }: TimelineItemProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="timeline-item">
      {/* Timeline line */}
      {!isLast && (
        <div 
          className="timeline-line"
          style={{
            transform: isInView ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 0.8s ease-out 0.3s',
          }}
        />
      )}
      
      {/* Timeline dot */}
      <motion.div
        className="timeline-dot"
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.4, delay: index * 0.15 }}
      />
      
      {/* Content */}
      <motion.div
        className="timeline-content"
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
        transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
      >
        <span className="timeline-year">{milestone.year}</span>
        <h3 className="timeline-title">{milestone.title}</h3>
        <p className="timeline-description">{milestone.description}</p>
      </motion.div>
    </div>
  );
}

interface TeamMemberCardProps {
  member: typeof TEAM_MEMBERS[0];
  index: number;
}

function TeamMemberCard({ member, index }: TeamMemberCardProps): JSX.Element {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlowCard
        className="team-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="team-card-image-wrapper">
          <img
            src={member.image}
            alt={`Professional portrait of ${member.name}, ${member.role} at Nowadays`}
            className="team-card-image"
            loading="lazy"
          />
          
          {/* Hover overlay with bio */}
          <motion.div
            className="team-card-overlay"
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="team-card-bio">{member.bio}</p>
            <div className="team-card-social">
              <a 
                href={member.social.linkedin} 
                className="team-card-social-link"
                aria-label={`${member.name}'s LinkedIn profile`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href={member.social.twitter} 
                className="team-card-social-link"
                aria-label={`${member.name}'s Twitter profile`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
        
        <div className="team-card-info">
          <h3 className="team-card-name">{member.name}</h3>
          <p className="team-card-role">{member.role}</p>
        </div>
      </GlowCard>
    </motion.div>
  );
}

// ============ MAIN COMPONENT ============

export default function AboutPage(): JSX.Element {
  useEffect(() => {
    // Reset scroll position on mount
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="about-page">
      {/* Page Header */}
      <section className="about-header">
        <div className="about-header-image-wrapper">
          <img
            src={TEAM_HEADER_IMAGE}
            alt="Diverse team of professionals collaborating in modern office environment"
            className="about-header-image"
          />
          <div className="about-header-overlay" />
        </div>
        
        <div className="about-header-content">
          <AnimatedSection>
            <h1 className="about-header-title">
              Building the future of
              <span className="text-gradient"> event marketing</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="about-header-subtitle">
              We're a team of engineers, designers, and event professionals 
              on a mission to eliminate the busywork that kills great events.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="about-mission">
        <div className="container">
          <AnimatedSection>
            <div className="mission-content">
              <span className="mission-label">Our Mission</span>
              <h2 className="mission-title">
                Every event professional deserves tools that work as hard as they do
              </h2>
              <p className="mission-text">
                We started Nowadays because we've been there — drowning in spreadsheets, 
                chasing venue callbacks, and watching great events suffer from operational chaos. 
                The event industry runs on relationships, but the work behind those relationships 
                is broken. Our AI agents handle the repetitive, the tedious, and the time-consuming, 
                so you can focus on what actually matters: creating experiences that bring people together.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* YC Badge Section */}
      <section className="about-yc">
        <div className="container">
          <AnimatedSection>
            <div className="yc-content">
              <div className="yc-badge">
                <span className="yc-logo">Y Combinator</span>
                <span className="yc-batch">S23</span>
              </div>
              <p className="yc-text">
                Backed by Y Combinator and leading investors, we're part of a 
                community that's built companies like Stripe, Airbnb, and Dropbox. 
                The same rigor that powers those platforms now powers your events.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Grid */}
      <section className="about-team">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-label">The Team</span>
              <h2 className="section-title">Meet the builders</h2>
              <p className="section-subtitle">
                Engineers and operators who've scaled systems at the world's most demanding companies.
              </p>
            </div>
          </AnimatedSection>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamMemberCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Milestones */}
      <section className="about-timeline">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-label">Our Journey</span>
              <h2 className="section-title">From idea to impact</h2>
            </div>
          </AnimatedSection>

          <div className="timeline">
            {MILESTONES.map((milestone, index) => (
              <TimelineItem
                key={milestone.year + milestone.title}
                milestone={milestone}
                index={index}
                isLast={index === MILESTONES.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Press Logos */}
      <section className="about-press">
        <div className="container">
          <AnimatedSection>
            <p className="press-headline">Featured in</p>
            <div className="press-logos">
              {PRESS_LOGOS.map((logo) => (
                <div key={logo.name} className="press-logo">
                  <span className="press-logo-initials">{logo.initials}</span>
                  <span className="press-logo-name">{logo.name}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Inline Styles */}
      <style>{`
        .about-page {
          min-height: 100vh;
          background-color: var(--color-background);
          color: var(--color-text-primary);
        }

        /* Header */
        .about-header {
          position: relative;
          height: 70vh;
          min-height: 500px;
          max-height: 800px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .about-header-image-wrapper {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .about-header-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .about-header-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10, 15, 30, 0.4) 0%,
            rgba(10, 15, 30, 0.7) 50%,
            var(--color-background) 100%
          );
        }

        .about-header-content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 800px;
          padding: 0 var(--space-4);
        }

        .about-header-title {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 600;
          line-height: 1.1;
          margin-bottom: var(--space-6);
          color: var(--color-text-primary);
        }

        .text-gradient {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-300) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-header-subtitle {
          font-family: var(--font-body);
          font-size: clamp(1.125rem, 2vw, 1.375rem);
          line-height: 1.6;
          color: var(--color-text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        /* Mission */
        .about-mission {
          padding: var(--space-20) 0;
          border-bottom: 1px solid var(--color-border);
        }

        .mission-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .mission-label {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-primary);
          margin-bottom: var(--space-4);
        }

        .mission-title {
          font-family: var(--font-heading);
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 500;
          line-height: 1.3;
          margin-bottom: var(--space-6);
          color: var(--color-text-primary);
        }

        .mission-text {
          font-family: var(--font-body);
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--color-text-secondary);
        }

        /* YC Section */
        .about-yc {
          padding: var(--space-16) 0;
          background-color: var(--color-surface);
        }

        .yc-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-6);
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }

        .yc-badge {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-5);
          background-color: var(--color-surface-raised);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-full);
        }

        .yc-logo {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
        }

        .yc-batch {
          font-family: var(--font-mono);
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-primary);
          padding: var(--space-1) var(--space-3);
          background-color: var(--color-primary-light);
          border-radius: var(--radius-full);
        }

        .yc-text {
          font-family: var(--font-body);
          font-size: 1rem;
          line-height: 1.7;
          color: var(--color-text-secondary);
        }

        /* Team Section */
        .about-team {
          padding: var(--space-20) 0;
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .section-label {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-primary);
          margin-bottom: var(--space-3);
        }

        .section-title {
          font-family: var(--font-heading);
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 500;
          margin-bottom: var(--space-4);
          color: var(--color-text-primary);
        }

        .section-subtitle {
          font-family: var(--font-body);
          font-size: 1.125rem;
          color: var(--color-text-secondary);
          max-width: 500px;
          margin: 0 auto;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: var(--space-6);
        }

        .team-card {
          overflow: hidden;
        }

        .team-card-image-wrapper {
          position: relative;
          aspect-ratio: 1;
          overflow: hidden;
        }

        .team-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .team-card:hover .team-card-image {
          transform: scale(1.05);
        }

        .team-card-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: var(--space-5);
          background: linear-gradient(
            to top,
            rgba(10, 15, 30, 0.95) 0%,
            rgba(10, 15, 30, 0.7) 60%,
            transparent 100%
          );
        }

        .team-card-bio {
          font-family: var(--font-body);
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--color-text-secondary);
          margin-bottom: var(--space-4);
        }

        .team-card-social {
          display: flex;
          gap: var(--space-3);
        }

        .team-card-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: var(--color-text-primary);
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-full);
          transition: all 0.2s ease;
        }

        .team-card-social-link:hover {
          background-color: var(--color-primary);
          color: var(--color-primary-foreground);
          transform: translateY(-2px);
        }

        .team-card-info {
          padding: var(--space-5);
        }

        .team-card-name {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: var(--space-1);
        }

        .team-card-role {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }

        /* Timeline */
        .about-timeline {
          padding: var(--space-20) 0;
          background-color: var(--color-surface);
        }

        .timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding-left: var(--space-8);
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background-color: var(--color-border);
        }

        .timeline-item {
          position: relative;
          padding-bottom: var(--space-10);
        }

        .timeline-item:last-child {
          padding-bottom: 0;
        }

        .timeline-line {
          position: absolute;
          left: -var(--space-8);
          top: 24px;
          width: 2px;
          height: calc(100% - 24px);
          background-color: var(--color-primary);
        }

        .timeline-dot {
          position: absolute;
          left: calc(-var(--space-8) - 5px);
          top: 8px;
          width: 12px;
          height: 12px;
          background-color: var(--color-primary);
          border-radius: 50%;
          border: 2px solid var(--color-surface);
        }

        .timeline-content {
          padding-left: var(--space-6);
        }

        .timeline-year {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-primary);
          padding: var(--space-1) var(--space-3);
          background-color: var(--color-primary-light);
          border-radius: var(--radius-full);
          margin-bottom: var(--space-3);
        }

        .timeline-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: var(--space-2);
        }

        .timeline-description {
          font-family: var(--font-body);
          font-size: 1rem;
          line-height: 1.7;
          color: var(--color-text-secondary);
        }

        /* Press */
        .about-press {
          padding: var(--space-16) 0;
          border-top: 1px solid var(--color-border);
        }

        .press-headline {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          text-align: center;
          margin-bottom: var(--space-8);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .press-logos {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: var(--space-8);
        }

        .press-logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          opacity: 0.6;
          transition: opacity 0.2s ease;
        }

        .press-logo:hover {
          opacity: 1;
        }

        .press-logo-initials {
          font-family: var(--font-mono);
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-text-primary);
          padding: var(--space-2) var(--space-3);
          background-color: var(--color-surface-raised);
          border-radius: var(--radius-sm);
        }

        .press-logo-name {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 500;
          color: var(--color-text-secondary);
        }

        /* Container */
        .container {
          width: 100%;
          max-width: var(--max-content-width);
          margin: 0 auto;
          padding: 0 var(--space-4);
        }

        @media (min-width: 640px) {
          .container {
            padding: 0 var(--space-6);
          }
        }

        @media (min-width: 1024px) {
          .container {
            padding: 0 var(--space-8);
          }
        }

        @media (min-width: 1280px) {
          .container {
            padding: 0 var(--space-12);
          }
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .about-header {
            height: 60vh;
            min-height: 400px;
          }

          .team-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: var(--space-4);
          }

          .timeline {
            padding-left: var(--space-6);
          }

          .timeline::before {
            left: 0;
          }

          .timeline-line {
            left: -var(--space-6);
          }

          .timeline-dot {
            left: calc(-var(--space-6) - 5px);
          }

          .press-logos {
            gap: var(--space-6);
          }

          .press-logo-name {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .team-grid {
            grid-template-columns: 1fr;
          }

          .yc-badge {
            flex-direction: column;
            gap: var(--space-2);
          }
        }
      `}</style>
    </main>
  );
}