import { useState, useEffect, useRef, MutableRefObject } from 'react';
import { CENTURY_CELL_WIDTH, CENTURY_SETS } from '../constants';

export interface UseCenturyAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseCenturyAnimationReturn {
  currentCentury: number;
}

/**
 * Hook to manage century timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current century
 * Animation advances based on decade-within-century progress
 * @param params - Animation parameters
 * @returns Current century state (e.g., 21 for 21st century)
 */
export const useCenturyAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseCenturyAnimationParams): UseCenturyAnimationReturn => {
  const [currentCentury, setCurrentCentury] = useState(21);
  const requestRef = useRef<number | null>(null);
  const lastCenturyRef = useRef<number>(-1);

  useEffect(() => {
    const animate = () => {
      const date = new Date();
      const year = date.getFullYear();
      const century = Math.ceil(year / 100);

      // Update current century for highlighting
      if (lastCenturyRef.current !== century) {
        lastCenturyRef.current = century;
        setCurrentCentury(century);
      }

      // Calculate century progress based on decade within century
      const yearInCentury = year % 100;
      const decadeInCentury = Math.floor(yearInCentury / 10);
      const yearInDecade = yearInCentury % 10;
      
      const daysInYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
      const dayOfYear = Math.floor((date.getTime() - new Date(year, 0, 0).getTime()) / 86400000);
      const yearProgress = dayOfYear / daysInYear;
      
      const centuryProgress = (decadeInCentury + (yearInDecade + yearProgress) / 10) / 10;

      // For cycling, show centuries 20-29 (1900s-2800s)
      const baseCentury = 20;
      const centuriesPerSet = 10;
      const relativeCentury = (century - baseCentury) % centuriesPerSet;
      const preciseTime = relativeCentury + centuryProgress;

      // Calculate pixel position
      const middleSetIndex = Math.floor(CENTURY_SETS / 2);
      const currentPixelPosition = (middleSetIndex * centuriesPerSet + preciseTime) * CENTURY_CELL_WIDTH;
      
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

  return { currentCentury };
};
