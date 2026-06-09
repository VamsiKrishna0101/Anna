import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useMobileMenu } from '@/hooks/useMobileMenu';

interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
  isSection?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Features', href: '/features' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const LANDING_SECTIONS: NavLink[] = [
  { label: 'Features', href: '#features', isSection: true },
  { label: 'Pricing', href: '#pricing', isSection: true },
  { label: 'Testimonials', href: '#testimonials', isSection: true },
];

export function Navbar(): JSX.Element {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { isOpen, close, toggle } = useMobileMenu();

  const isLandingPage = location.pathname === '/';

  // Handle scroll effect for frosted glass header
  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section on landing page
  useEffect(() => {
    if (!isLandingPage) {
      setActiveSection('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0,
      }
    );

    LANDING_SECTIONS.forEach((section) => {
      const element = document.querySelector(section.href);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [isLandingPage]);

  const handleSectionClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string): void => {
      e.preventDefault();
      close();

      if (!isLandingPage) {
        navigate(`/${href}`);
        return;
      }

      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [isLandingPage, navigate, close]
  );

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, link: NavLink): void => {
      if (link.isSection) {
        handleSectionClick(e, link.href);
      } else {
        close();
      }
    },
    [handleSectionClick, close]
  );

  const isLinkActive = (link: NavLink): boolean => {
    if (link.isSection) {
      return activeSection === link.href;
    }
    return location.pathname === link.href;
  };

  return (
    <>
      <motion.header
        className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="navbar__container">
          {/* Logo + YC Badge */}
          <div className="navbar__brand">
            <Link to="/" className="navbar__logo" aria-label="Nowadays - Home">
              <span className="navbar__logo-text">Nowadays</span>
            </Link>
            <span className="navbar__badge">Backed by YC</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="navbar__nav" aria-label="Main navigation">
            <ul className="navbar__links">
              {isLandingPage
                ? LANDING_SECTIONS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link)}
                        className={`navbar__link ${
                          isLinkActive(link) ? 'navbar__link--active' : ''
                        }`}
                        aria-current={isLinkActive(link) ? 'true' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))
                : NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        onClick={() => close()}
                        className={`navbar__link ${
                          isLinkActive(link) ? 'navbar__link--active' : ''
                        }`}
                        aria-current={isLinkActive(link) ? 'page' : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
            </ul>
          </nav>

          {/* CTA Buttons */}
          <div className="navbar__actions">
            <Link
              to="/contact"
              className="btn btn--secondary btn--sm"
              onClick={() => close()}
            >
              Book Demo
            </Link>
            <Link
              to="/contact"
              className="btn btn--primary btn--sm"
              onClick={() => close()}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="navbar__toggle"
            onClick={toggle}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {isOpen ? (
                <X size={24} aria-hidden="true" />
              ) : (
                <Menu size={24} aria-hidden="true" />
              )}
            </motion.div>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="mobile-menu__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              aria-hidden="true"
            />

            {/* Menu Panel */}
            <motion.div
              id="mobile-menu"
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="mobile-menu__header">
                <span className="mobile-menu__title">Menu</span>
                <button
                  type="button"
                  className="mobile-menu__close"
                  onClick={close}
                  aria-label="Close menu"
                >
                  <X size={24} aria-hidden="true" />
                </button>
              </div>

              <nav className="mobile-menu__nav" aria-label="Mobile navigation">
                <ul className="mobile-menu__links">
                  {isLandingPage
                    ? LANDING_SECTIONS.map((link, index) => (
                        <motion.li
                          key={link.href}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <a
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link)}
                            className={`mobile-menu__link ${
                              isLinkActive(link)
                                ? 'mobile-menu__link--active'
                                : ''
                            }`}
                          >
                            {link.label}
                            <ChevronRight
                              size={20}
                              className="mobile-menu__link-icon"
                              aria-hidden="true"
                            />
                          </a>
                        </motion.li>
                      ))
                    : NAV_LINKS.map((link, index) => (
                        <motion.li
                          key={link.href}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Link
                            to={link.href}
                            onClick={() => close()}
                            className={`mobile-menu__link ${
                              isLinkActive(link)
                                ? 'mobile-menu__link--active'
                                : ''
                            }`}
                          >
                            {link.label}
                            <ChevronRight
                              size={20}
                              className="mobile-menu__link-icon"
                              aria-hidden="true"
                            />
                          </Link>
                        </motion.li>
                      ))}
                </ul>
              </nav>

              <div className="mobile-menu__footer">
                <Link
                  to="/contact"
                  className="btn btn--primary btn--lg btn--full"
                  onClick={() => close()}
                >
                  Get Started
                </Link>
                <Link
                  to="/contact"
                  className="btn btn--secondary btn--lg btn--full"
                  onClick={() => close()}
                >
                  Book Demo
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
