import React from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface PricingFeature {
  text: string;
  included: boolean;
}

interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: number | null;
  priceUnit?: string;
  billingPeriod?: string;
  features: Array<PricingFeature | string>;
  ctaText?: string;
  ctaAction?: string;
  recommended?: boolean;
  popular?: boolean;
  cta?: string;
}

interface PricingCardProps {
  tier?: PricingTier;
  id?: string;
  name?: string;
  price?: number | null;
  description?: string;
  features?: Array<PricingFeature | string>;
  cta?: string;
  popular?: boolean;
  delay?: number;
  onSelect?: (tierId: string) => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  tier,
  id,
  name,
  price,
  description,
  features,
  cta,
  popular,
  delay,
  onSelect,
}) => {
  const normalizedTier: PricingTier = tier ?? {
    id: id ?? name ?? 'pricing-tier',
    name: name ?? '',
    description: description ?? '',
    price: price ?? null,
    priceUnit: '/mo',
    billingPeriod: '',
    features: features ?? [],
    ctaText: cta ?? 'Get Started',
    recommended: popular,
  };

  const isRecommended = normalizedTier.recommended ?? normalizedTier.popular ?? false;

  const handleSelect = (): void => {
    onSelect?.(normalizedTier.id);
  };

  return (
    <Card
      variant="default"
      className={`pricing-card ${isRecommended ? 'pricing-card--recommended' : ''}`}
      style={{ animationDelay: `${delay ?? 0}s` }}
    >
      {isRecommended && (
        <div className="pricing-card__badge">
          <span className="pricing-card__badge-text">MOST POPULAR</span>
        </div>
      )}

      <div className="pricing-card__header">
        <h3 className="pricing-card__name">{normalizedTier.name}</h3>
        <p className="pricing-card__description">{normalizedTier.description}</p>
      </div>

      <div className="pricing-card__price">
        <span className="pricing-card__price-amount">
          {normalizedTier.price === null ? 'Custom' : `$${normalizedTier.price}`}
        </span>
        {normalizedTier.price !== null && normalizedTier.price > 0 && (
          <span className="pricing-card__price-unit">{normalizedTier.priceUnit}</span>
        )}
        <span className="pricing-card__billing-period">{normalizedTier.billingPeriod}</span>
      </div>

      <ul className="pricing-card__features">
        {normalizedTier.features.map((feature, index) => {
          const normalizedFeature = typeof feature === 'string'
            ? { text: feature, included: true }
            : feature;

          return (
          <li
            key={index}
            className={`pricing-card__feature ${!normalizedFeature.included ? 'pricing-card__feature--excluded' : ''}`}
          >
            <span className="pricing-card__feature-icon">
              <Check size={16} />
            </span>
            <span className="pricing-card__feature-text">{normalizedFeature.text}</span>
          </li>
          );
        })}
      </ul>

      <div className="pricing-card__cta">
        <Button
          variant={isRecommended ? 'primary' : 'secondary'}
          size="lg"
          fullWidth
          onClick={handleSelect}
          aria-label={`Select ${normalizedTier.name} plan - ${normalizedTier.ctaText}`}
        >
          {normalizedTier.ctaText}
        </Button>
      </div>
    </Card>
  );
};

export default PricingCard;
