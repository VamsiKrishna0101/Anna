import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage(): JSX.Element {
  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <motion.div
          className="not-found-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* 404 Number */}
          <motion.h1
            className="not-found-code"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            404
          </motion.h1>

          {/* Divider Line */}
          <motion.div
            className="not-found-divider"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          />

          {/* Message */}
          <motion.div
            className="not-found-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="not-found-title">Page Not Found</h2>
            <p className="not-found-description">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            className="not-found-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              to="/"
              className="not-found-btn not-found-btn--primary"
              aria-label="Return to homepage"
            >
              <Home size={18} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <button
              onClick={() => window.history.back()}
              className="not-found-btn not-found-btn--secondary"
              aria-label="Go back to previous page"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span>Go Back</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .not-found-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-6);
          background-color: var(--color-background);
          background-image: 
            radial-gradient(ellipse at 20% 30%, rgba(14, 207, 177, 0.03) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(14, 207, 177, 0.02) 0%, transparent 50%);
        }

        .not-found-container {
          width: 100%;
          max-width: 480px;
          text-align: center;
        }

        .not-found-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-6);
        }

        .not-found-code {
          font-family: var(--font-heading);
          font-size: clamp(6rem, 15vw, 10rem);
          font-weight: 700;
          line-height: 1;
          color: var(--color-primary);
          text-shadow: 0 0 60px rgba(14, 207, 177, 0.3);
          letter-spacing: -0.02em;
        }

        .not-found-divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--color-primary),
            transparent
          );
          border-radius: 1px;
        }

        .not-found-text {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .not-found-title {
          font-family: var(--font-heading);
          font-size: var(--font-size-2xl);
          font-weight: 600;
          color: var(--color-text-primary);
          line-height: 1.2;
        }

        .not-found-description {
          font-family: var(--font-body);
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          line-height: 1.6;
          max-width: 320px;
          margin: 0 auto;
        }

        .not-found-actions {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          width: 100%;
          max-width: 280px;
          margin-top: var(--space-2);
        }

        @media (min-width: 480px) {
          .not-found-actions {
            flex-direction: row;
            justify-content: center;
            max-width: none;
          }
        }

        .not-found-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-6);
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          font-weight: 600;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 200ms ease;
          text-decoration: none;
          border: none;
          min-height: 44px;
        }

        .not-found-btn:focus-visible {
          outline: 2px solid var(--color-primary);
          outline-offset: 2px;
        }

        .not-found-btn--primary {
          background-color: var(--color-primary);
          color: var(--color-primary-foreground);
        }

        .not-found-btn--primary:hover {
          background-color: var(--color-primary-hover);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(14, 207, 177, 0.25);
        }

        .not-found-btn--primary:active {
          transform: translateY(0);
        }

        .not-found-btn--secondary {
          background-color: transparent;
          color: var(--color-text-primary);
          border: 1px solid var(--color-border);
        }

        .not-found-btn--secondary:hover {
          background-color: var(--color-surface-raised);
          border-color: var(--color-border-focus);
        }
      `}</style>
    </div>
  );
}