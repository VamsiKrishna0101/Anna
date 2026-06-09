import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface GlowCardProps {
  children?: React.ReactNode;
  className?: string;
  enableMouseGlow?: boolean;
  glowColor?: string;
  glowIntensity?: 'subtle' | 'medium' | 'strong';
  hoverScale?: number;
  onClick?: () => void;
  onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
  as?: 'div' | 'article' | 'section' | 'button';
  ariaLabel?: string;
  title?: string;
  description?: string;
  image?: string;
  icon?: LucideIcon;
  delay?: number;
}

interface MousePosition {
  x: number;
  y: number;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  enableMouseGlow = true,
  glowColor = 'var(--color-primary-500)',
  glowIntensity = 'medium',
  hoverScale = 1.02,
  onClick,
  onMouseEnter,
  onMouseLeave,
  as: Component = 'div',
  ariaLabel,
  title,
  description,
  image,
  icon: Icon,
  delay = 0,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Detect touch device on mount
  React.useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isTouchDevice || !enableMouseGlow) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  }, [isTouchDevice, enableMouseGlow]);

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    onMouseEnter?.(e);
  }, [onMouseEnter]);

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
    onMouseLeave?.(e);
  }, [onMouseLeave]);

  const intensityMap = {
    subtle: '150px',
    medium: '200px',
    strong: '300px',
  };

  const glowSize = intensityMap[glowIntensity];

  const isInteractive = !!onClick || Component === 'button';
  const cardContent = children ?? (
    <>
      {image && (
        <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
          <img
            src={image}
            alt={title ? `${title} feature visual` : 'Feature visual'}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              objectFit: 'cover',
            }}
          />
        </div>
      )}
      <div style={{ padding: 'var(--space-6)' }}>
        {Icon && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              marginBottom: 'var(--space-4)',
              borderRadius: 'var(--radius-md, 8px)',
              background: 'rgba(14, 207, 177, 0.1)',
              color: 'var(--color-primary)',
            }}
          >
            <Icon size={22} />
          </div>
        )}
        {title && (
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-3)',
            }}
          >
            {title}
          </h3>
        )}
        {description && (
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9375rem',
              lineHeight: 1.6,
              color: 'var(--color-text-secondary)',
            }}
          >
            {description}
          </p>
        )}
      </div>
    </>
  );

  return (
    <motion.div
      ref={cardRef}
      className={`glow-card ${className}`.trim()}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={{ scale: hoverScale }}
      transition={{ duration: 0.3, delay, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg, 12px)',
        background: 'var(--color-surface, #1A2332)',
        border: '1px solid var(--color-border, #1E293B)',
        overflow: 'hidden',
        cursor: isInteractive ? 'pointer' : 'default',
      } as React.CSSProperties}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={(e) => {
        if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {/* Mouse-following radial glow effect */}
      {!isTouchDevice && enableMouseGlow && (
        <div
          className="glow-card__radial-glow"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: 'none',
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 300ms ease-out',
            background: `radial-gradient(${glowSize} circle at ${mousePosition.x}px ${mousePosition.y}px, ${glowColor}15, transparent 70%)`,
          }}
        />
      )}

      {/* Static border glow on hover */}
      <div
        className="glow-card__border-glow"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 300ms ease-out',
          boxShadow: `inset 0 0 0 1px ${glowColor}40, 0 0 20px ${glowColor}20`,
        }}
      />

      {/* Content wrapper */}
      <div
        className="glow-card__content"
        style={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
        }}
      >
        {cardContent}
      </div>
    </motion.div>
  );
};

export default GlowCard;
