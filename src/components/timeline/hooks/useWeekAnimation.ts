import { useState, useEffect, useRef, MutableRefObject } from 'react';
import { WEEK_CELL_WIDTH, SECOND_SETS, getWeekNumber, getWeeksInYear } from '../constants';

export interface UseWeekAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseWeekAnimationReturn {
  currentWeek: number;
}

/**
 * Hook to manage week timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current ISO week number (1-52 or 1-53)
 * @param params - Animation parameters
 * @returns Current week state
 */
export const useWeekAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseWeekAnimationParams): UseWeekAnimationReturn => {
  const [currentWeek, setCurrentWeek] = useState(1);
  const requestRef = useRef<number | null>(null);
  const lastWeekRef = useRef<number>(-1);

  useEffect(() => {
    const animate = () => {
      const date = new Date();
      const year = date.getFullYear();
      const weekNumber = getWeekNumber(date);
      const weeksInYear = getWeeksInYear(year);

      // Calculate day of week progress (0-6, Monday = 0)
      const dayOfWeek = (date.getDay() + 6) % 7; // Convert Sunday=0 to Monday=0
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const seconds = date.getSeconds();
      const milliseconds = date.getMilliseconds();

      // Calculate precise time with sub-week accuracy for smooth scrolling
      const daysInWeek = 7;
      const dayProgress = (hours + (minutes + (seconds + milliseconds / 1000) / 60) / 60) / 24;
      const weekProgress = (dayOfWeek + dayProgress) / daysInWeek;
      const preciseTime = (weekNumber - 1) + weekProgress; // 0-based for calculation

      // Update current week for highlighting (only on week change)
      if (lastWeekRef.current !== weekNumber) {
        lastWeekRef.current = weekNumber;
        setCurrentWeek(weekNumber);
      }

      // Anchor to the middle set for infinite scrolling visual effect
      const middleSetIndex = Math.floor(SECOND_SETS / 2);

      // Calculate pixel position of current week cell
      const currentPixelPosition =
        (middleSetIndex * weeksInYear + preciseTime) * WEEK_CELL_WIDTH;

      // Center calculation - anchor the LEFT edge of active cell to center marker
      const centerOffset = containerWidth / 2;
      const translateX = centerOffset - currentPixelPosition;

      // Apply hardware-accelerated transform with will-change hint
      if (scrollRef.current) {
        scrollRef.current.style.transform = `translate3d(${translateX}px, 0, 0)`;
      }

      // Continue animation loop
      requestRef.current = requestAnimationFrame(animate);
    };

    // Start animation only if isAnimating is true
    if (isAnimating) {
      requestRef.current = requestAnimationFrame(animate);
    }

    // Cleanup on unmount
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [scrollRef, containerWidth, isAnimating]);

  return { currentWeek };
};
