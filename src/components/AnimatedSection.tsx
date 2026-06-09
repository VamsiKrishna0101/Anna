import { useRef, ReactNode, Children, isValidElement } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  staggerChildren?: number;
  threshold?: number;
  once?: boolean;
  amount?: number;
  id?: string;
  style?: React.CSSProperties;
}

interface ChildProps {
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedSection({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  staggerChildren = 0.1,
  threshold = 0.2,
  once = true,
  amount,
  id,
  style,
}: AnimatedSectionProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isReady } = useScrollAnimation();
  
  const inViewAmount = amount ?? threshold;
  
  const isInView = useInView(ref, {
    once,
    amount: inViewAmount,
  });

  if (!isReady) {
    return (
      <div ref={ref} id={id} className={className} style={style}>
        {children}
      </div>
    );
  }

  if (prefersReducedMotion) {
    return (
      <div ref={ref} id={id} className={className} style={style}>
        {children}
      </div>
    );
  }

  const customContainerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren: delay,
      },
    },
  };

  const customItemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const childrenArray = Children.toArray(children);
  const hasMultipleChildren = childrenArray.length > 1;

  if (hasMultipleChildren) {
    return (
      <motion.div
        ref={ref}
        id={id}
        className={className}
        style={style}
        variants={customContainerVariants}
        initial="visible"
        animate={isInView ? 'visible' : 'visible'}
      >
        {childrenArray.map((child, index) => {
          if (isValidElement<ChildProps>(child)) {
            return (
              <motion.div
                key={index}
                variants={customItemVariants}
                style={{ willChange: 'transform, opacity' }}
              >
                {child}
              </motion.div>
            );
          }
          return (
            <motion.div
              key={index}
              variants={customItemVariants}
              style={{ willChange: 'transform, opacity' }}
            >
              {child}
            </motion.div>
          );
        })}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      id={id}
      className={className}
      variants={customItemVariants}
      initial="visible"
      animate={isInView ? 'visible' : 'visible'}
      style={{ ...style, willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedItemProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function AnimatedItem({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
}: AnimatedItemProps): JSX.Element {
  const { prefersReducedMotion, isReady } = useScrollAnimation();

  if (!isReady || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={itemVariants}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.1,
  delayChildren = 0,
}: StaggerContainerProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isReady } = useScrollAnimation();
  
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  if (!isReady || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  );
}

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  direction = 'up',
  distance = 24,
}: FadeInProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isReady } = useScrollAnimation();
  
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  if (!isReady || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: distance };
      case 'down':
        return { y: -distance };
      case 'left':
        return { x: distance };
      case 'right':
        return { x: -distance };
      case 'none':
        return {};
      default:
        return { y: distance };
    }
  };

  const variants: Variants = {
    hidden: {
      opacity: 0,
      ...getInitialPosition(),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

interface ScaleInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  scale?: number;
}

export function ScaleIn({
  children,
  className = '',
  delay = 0,
  duration = 0.5,
  scale = 0.95,
}: ScaleInProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isReady } = useScrollAnimation();
  
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  if (!isReady || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants: Variants = {
    hidden: {
      opacity: 0,
      scale,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}
