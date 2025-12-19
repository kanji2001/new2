import { useState, useEffect, useRef, MutableRefObject } from 'react';
import { DATE_CELL_WIDTH, SECOND_SETS, getDaysInMonth } from '../constants';

export interface UseDateAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseDateAnimationReturn {
  currentDate: number;
}

/**
 * Hook to manage date timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current date of month (1-28/29/30/31)
 * Handles varying month lengths and leap years
 * @param params - Animation parameters
 * @returns Current date state
 */
export const useDateAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseDateAnimationParams): UseDateAnimationReturn => {
  const [currentDate, setCurrentDate] = useState(1);
  const requestRef = useRef<number | null>(null);
  const lastDateRef = useRef<number>(-1);

  useEffect(() => {
    const animate = () => {
      const date = new Date();
      const year = date.getFullYear();
      const month = date.getMonth(); // 0-11
      const dayOfMonth = date.getDate(); // 1-31
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const seconds = date.getSeconds();
      const milliseconds = date.getMilliseconds();

      const daysInMonth = getDaysInMonth(year, month);

      // Calculate precise time with sub-day accuracy for smooth scrolling
      const hoursInDay = 24;
      const dayProgress = (hours + (minutes + (seconds + milliseconds / 1000) / 60) / 60) / hoursInDay;
      const preciseTime = (dayOfMonth - 1) + dayProgress; // 0-based for calculation

      // Update current date for highlighting (only on date change)
      if (lastDateRef.current !== dayOfMonth) {
        lastDateRef.current = dayOfMonth;
        setCurrentDate(dayOfMonth);
      }

      // Anchor to the middle set for infinite scrolling visual effect
      const middleSetIndex = Math.floor(SECOND_SETS / 2);

      // Calculate pixel position of current date cell
      const currentPixelPosition =
        (middleSetIndex * daysInMonth + preciseTime) * DATE_CELL_WIDTH;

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

  return { currentDate };
};
