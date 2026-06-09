import { useEffect, useState } from 'react';

interface UseScrollAnimationReturn {
  isReady: boolean;
  prefersReducedMotion: boolean;
}

export function useScrollAnimation(): UseScrollAnimationReturn {
  const [isReady, setIsReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setIsReady(true);
    setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  return {
    isReady,
    prefersReducedMotion,
  };
}
