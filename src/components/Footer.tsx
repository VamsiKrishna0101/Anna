import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github, ExternalLink } from 'lucide-react';

// ============ TYPES ============

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

// ============ DATA ============

const footerColumns: FooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Integrations', href: '/features#integrations' },
      { label: 'Changelog', href: '/changelog' },
      { label: 'Roadmap', href: '/roadmap' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press Kit', href: '/press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs', external: true },
      { label: 'API Reference', href: '/api', external: true },
      { label: 'Community', href: '/community', external: true },
      { label: 'Templates', href: '/templates' },
      { label: 'Webinars', href: '/webinars' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Security', href: '/security' },
      { label: 'GDPR', href: '/gdpr' },
    ],
  },
];

const socialLinks: FooterLink[] = [
  { label: 'LinkedIn', href: 'https://linkedin.com/company/nowadays', external: true },
  { label: 'Twitter', href: 'https://twitter.com/nowadaysai', external: true },
  { label: 'GitHub', href: 'https://github.com/nowadaysai', external: true },
];

// ============ SUB-COMPONENTS ============

function FooterLinkItem({ link }: { link: FooterLink }): JSX.Element {
  const isExternal = link.external ?? false;

  if (isExternal) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="footer-link footer-link--external"
        aria-label={`${link.label} (opens in new tab)`}
      >
        {link.label}
        <ExternalLink size={12} aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link to={link.href} className="footer-link">
      {link.label}
    </Link>
  );
}

function SocialIcon({ link }: { link: FooterLink }): JSX.Element {
  const getIcon = (): JSX.Element => {
    switch (link.label) {
      case 'LinkedIn':
        return <Linkedin size={20} />;
      case 'Twitter':
        return <Twitter size={20} />;
      case 'GitHub':
        return <Github size={20} />;
      default:
        return <ExternalLink size={20} />;
    }
  };

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="social-link"
      aria-label={`Follow us on ${link.label}`}
    >
      {getIcon()}
    </a>
  );
}

function FooterColumnComponent({ column }: { column: FooterColumn }): JSX.Element {
  return (
    <div className="footer-column">
      <h3 className="footer-column__title">{column.title}</h3>
      <ul className="footer-column__list" role="list">
        {column.links.map((link) => (
          <li key={`${column.title}-${link.label}`} className="footer-column__item">
            <FooterLinkItem link={link} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function BuiltWithForge(): JSX.Element {
  return (
    <a
      href="https://forge.com"
      target="_blank"
      rel="noopener noreferrer"
      className="forge-badge"
      aria-label="Built with Forge (opens in new tab)"
    >
      <span className="forge-badge__text">Built with</span>
      <span className="forge-badge__brand">Forge</span>
    </a>
  );
}

// ============ MAIN COMPONENT ============

export default function Footer(): JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        {/* Main Footer Content */}
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label="Nowadays Home">
              <span className="footer__logo-text">Nowadays</span>
            </Link>
            <p className="footer__tagline">
              AI-powered event marketing platform that finds venues, negotiates rates, and coordinates events—autonomously.
            </p>
          </div>

          {/* Link Columns */}
          {footerColumns.map((column) => (
            <FooterColumnComponent key={column.title} column={column} />
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <p className="footer__copyright">
              © {currentYear} Nowadays, Inc. All rights reserved.
            </p>
          </div>

          <div className="footer__bottom-center">
            <BuiltWithForge />
          </div>

          <div className="footer__bottom-right">
            <ul className="social-links" role="list" aria-label="Social media links">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <SocialIcon link={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}