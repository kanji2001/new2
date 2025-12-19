import { useState, useEffect, useRef, MutableRefObject } from 'react';
import { DECADE_CELL_WIDTH, DECADE_SETS } from '../constants';

export interface UseDecadeAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseDecadeAnimationReturn {
  currentDecade: number;
}

/**
 * Hook to manage decade timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current decade
 * Animation advances based on year-within-decade progress
 * @param params - Animation parameters
 * @returns Current decade state
 */
export const useDecadeAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseDecadeAnimationParams): UseDecadeAnimationReturn => {
  const [currentDecade, setCurrentDecade] = useState(2020);
  const requestRef = useRef<number | null>(null);
  const lastDecadeRef = useRef<number>(-1);

  useEffect(() => {
    const animate = () => {
      const date = new Date();
      const year = date.getFullYear();
      const decadeStart = Math.floor(year / 10) * 10;

      // Update current decade for highlighting
      if (lastDecadeRef.current !== decadeStart) {
        lastDecadeRef.current = decadeStart;
        setCurrentDecade(decadeStart);
      }

      // Calculate decade progress based on year within decade (0-9)
      const yearInDecade = year % 10;
      const daysInYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
      const dayOfYear = Math.floor((date.getTime() - new Date(year, 0, 0).getTime()) / 86400000);
      const yearProgress = dayOfYear / daysInYear;
      const decadeProgress = (yearInDecade + yearProgress) / 10;

      // For cycling, use decades from 2000s onwards
      const baseDecade = 2000;
      const decadesPerSet = 10; // Show 10 decades per set (2000s-2090s)
      const relativeDecade = ((decadeStart - baseDecade) / 10) % decadesPerSet;
      const preciseTime = relativeDecade + decadeProgress;

      // Calculate pixel position
      const middleSetIndex = Math.floor(DECADE_SETS / 2);
      const currentPixelPosition = (middleSetIndex * decadesPerSet + preciseTime) * DECADE_CELL_WIDTH;
      
      // Center calculation
      const centerOffset = containerWidth / 2;
      const translateX = centerOffset - currentPixelPosition;

      // Apply smooth scroll with transform
      if (scrollRef.current) {
        scrollRef.current.style.transform = `translate3d(${translateX}px, 0, 0)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    // Start animation only if isAnimating is true
    if (isAnimating) {
      requestRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [scrollRef, containerWidth, isAnimating]);

  return { currentDecade };
};
