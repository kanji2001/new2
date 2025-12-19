import { useState, useEffect, useRef, MutableRefObject } from 'react';
import { YEAR_CELL_WIDTH, YEAR_SETS } from '../constants';

export interface UseYearAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseYearAnimationReturn {
  currentYear: number;
}

/**
 * Hook to manage year timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current year
 * Animation advances based on month-of-year progress
 * @param params - Animation parameters
 * @returns Current year state
 */
export const useYearAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseYearAnimationParams): UseYearAnimationReturn => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const requestRef = useRef<number | null>(null);
  const lastYearRef = useRef<number>(-1);

  useEffect(() => {
    const animate = () => {
      const date = new Date();
      const year = date.getFullYear();

      // Update current year for highlighting (only on year change)
      if (lastYearRef.current !== year) {
        lastYearRef.current = year;
        setCurrentYear(year);
      }

      // Calculate year progress based on month
      const daysInYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
      const dayOfYear = Math.floor((date.getTime() - new Date(year, 0, 0).getTime()) / 86400000);
      const yearProgress = dayOfYear / daysInYear;

      // For display, we'll cycle through a range of years (e.g., current year -5 to +4)
      const baseYear = 2020; // Start from 2020 for cycling
      const yearsPerSet = 10;
      const relativeYear = (year - baseYear) % yearsPerSet;
      const preciseTime = relativeYear + yearProgress;

      // Calculate pixel position
      const middleSetIndex = Math.floor(YEAR_SETS / 2);
      const currentPixelPosition = (middleSetIndex * yearsPerSet + preciseTime) * YEAR_CELL_WIDTH;
      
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

  return { currentYear };
};
