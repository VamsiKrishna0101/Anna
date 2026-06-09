import { forwardRef, type ReactNode, type HTMLAttributes } from 'react';

// ============================================
// TYPES
// ============================================

export type CardVariant = 'default' | 'highlighted' | 'glow-hover';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual variant of the card */
  variant?: CardVariant;
  /** Optional header content */
  header?: ReactNode;
  /** Main body content (can also use children) */
  body?: ReactNode;
  /** Optional footer content */
  footer?: ReactNode;
  /** Whether the card should take full width of its container */
  fullWidth?: boolean;
  /** Additional CSS class names */
  className?: string;
  /** Click handler for interactive cards */
  onClick?: () => void;
  /** Whether the card is disabled (reduces opacity and removes interactions) */
  disabled?: boolean;
  /** HTML element to render as (defaults to div) */
  as?: keyof JSX.IntrinsicElements;
}

// ============================================
// COMPONENT
// ============================================

/**
 * Card component with multiple variants and flexible content slots.
 * 
 * Variants:
 * - default: Standard card with subtle border and shadow
 * - highlighted: Elevated card with primary border accent
 * - glow-hover: Card with animated glow effect on hover
 * 
 * Slots:
 * - header: Top section, typically for titles or actions
 * - body: Main content area (also accepts children)
 * - footer: Bottom section, typically for actions or metadata
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      header,
      body,
      footer,
      fullWidth = false,
      className = '',
      onClick,
      disabled = false,
      as: Component = 'div',
      children,
      ...rest
    },
    ref
  ) => {
    // Build class names
    const baseClasses = 'card';
    const variantClass = `card--${variant}`;
    const widthClass = fullWidth ? 'card--full-width' : '';
    const interactiveClass = onClick ? 'card--interactive' : '';
    const disabledClass = disabled ? 'card--disabled' : '';
    
    const combinedClasses = [
      baseClasses,
      variantClass,
      widthClass,
      interactiveClass,
      disabledClass,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    // Handle click with disabled state
    const handleClick = () => {
      if (!disabled && onClick) {
        onClick();
      }
    };

    // Render with dynamic element type
    const Element = Component as React.ElementType;

    return (
      <Element
        ref={ref}
        className={combinedClasses}
        onClick={handleClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick && !disabled ? 0 : undefined}
        aria-disabled={disabled || undefined}
        {...rest}
      >
        {/* Header Slot */}
        {header && (
          <div className="card__header">
            {header}
          </div>
        )}

        {/* Body Slot - uses children if body prop not provided */}
        {(body || children) && (
          <div className="card__body">
            {body || children}
          </div>
        )}

        {/* Footer Slot */}
        {footer && (
          <div className="card__footer">
            {footer}
          </div>
        )}
      </Element>
    );
  }
);

Card.displayName = 'Card';

// ============================================
// CONVENIENCE EXPORTS
// ============================================

/**
 * Pre-configured Card variant for feature highlights
 */
export const FeatureCard = forwardRef<HTMLDivElement, Omit<CardProps, 'variant'>>(
  (props, ref) => <Card ref={ref} variant="glow-hover" {...props} />
);
FeatureCard.displayName = 'FeatureCard';

/**
 * Pre-configured Card variant for pricing tiers
 */
export const PricingCardComponent = forwardRef<HTMLDivElement, Omit<CardProps, 'variant'>>(
  (props, ref) => <Card ref={ref} variant="highlighted" {...props} />
);
PricingCardComponent.displayName = 'PricingCardComponent';

/**
 * Pre-configured Card variant for testimonials
 */
export const TestimonialCard = forwardRef<HTMLDivElement, Omit<CardProps, 'variant'>>(
  (props, ref) => <Card ref={ref} variant="default" {...props} />
);
TestimonialCard.displayName = 'TestimonialCard';

export default Card;