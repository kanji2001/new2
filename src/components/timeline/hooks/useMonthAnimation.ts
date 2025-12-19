import { useState, useEffect, useRef, MutableRefObject } from 'react';
import { MONTH_CELL_WIDTH, MONTH_SETS, getDaysInMonth } from '../constants';

export interface UseMonthAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseMonthAnimationReturn {
  currentMonth: number;
}

/**
 * Hook to manage month timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current month of year (1-12)
 * Animation advances based on day-of-month progress
 * @param params - Animation parameters
 * @returns Current month state
 */
export const useMonthAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseMonthAnimationParams): UseMonthAnimationReturn => {
  const [currentMonth, setCurrentMonth] = useState(1);
  const requestRef = useRef<number | null>(null);
  const lastMonthRef = useRef<number>(-1);

  useEffect(() => {
    const animate = () => {
      const date = new Date();
      const year = date.getFullYear();
      const month = date.getMonth() + 1; // 1-12
      const dayOfMonth = date.getDate(); // 1-31
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const seconds = date.getSeconds();
      const milliseconds = date.getMilliseconds();

      const daysInMonth = getDaysInMonth(year, month - 1); // getDaysInMonth expects 0-11

      // Calculate precise time with sub-month accuracy for smooth scrolling
      const hoursInDay = 24;
      const dayProgress = (hours + (minutes + (seconds + milliseconds / 1000) / 60) / 60) / hoursInDay;
      const monthProgress = ((dayOfMonth - 1) + dayProgress) / daysInMonth;
      const preciseTime = (month - 1) + monthProgress; // 0-based for calculation

      // Update current month for highlighting (only on month change)
      if (lastMonthRef.current !== month) {
        lastMonthRef.current = month;
        setCurrentMonth(month);
      }

      // Calculate scroll position
      const totalMonths = 12;
      const middleSetIndex = Math.floor(MONTH_SETS / 2);
      
      // Calculate pixel position of current month cell
      const currentPixelPosition = (middleSetIndex * totalMonths + preciseTime) * MONTH_CELL_WIDTH;
      
      // Center calculation - anchor the LEFT edge of active cell to center marker
      const centerOffset = containerWidth / 2;
      const translateX = centerOffset - currentPixelPosition;

      // Apply smooth scroll with transform instead of scrollLeft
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

  return { currentMonth };
};
