import { useState, useEffect, useRef, MutableRefObject } from 'react';

export interface UseGenericAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  cellWidth: number;
  itemsPerSet: number;
  sets: number;
  getCurrentValue: () => number;
  getPreciseTime: (date: Date) => number;
  isAnimating?: boolean;
}

export interface UseGenericAnimationReturn {
  currentValue: number;
}

/**
 * Generic hook to manage timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * @param params - Animation parameters
 * @returns Current value state
 */
export const useGenericAnimation = ({
  scrollRef,
  containerWidth,
  cellWidth,
  itemsPerSet,
  sets,
  getCurrentValue,
  getPreciseTime,
  isAnimating = true,
}: UseGenericAnimationParams): UseGenericAnimationReturn => {
  const [currentValue, setCurrentValue] = useState(getCurrentValue());
  const requestRef = useRef<number | null>(null);
  const lastValueRef = useRef<number>(-1);

  useEffect(() => {
    if (!isAnimating) {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = null;
      }
      return;
    }

    const animate = () => {
      const date = new Date();
      const value = getCurrentValue();
      const preciseTime = getPreciseTime(date);

      // Update current value for highlighting (only on value change)
      if (lastValueRef.current !== value) {
        lastValueRef.current = value;
        setCurrentValue(value);
      }

      // Anchor to the middle set for infinite scrolling visual effect
      const middleSetIndex = Math.floor(sets / 2);

      // Calculate pixel position of current cell
      const currentPixelPosition = (middleSetIndex * itemsPerSet + preciseTime) * cellWidth;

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

    // Start animation
    requestRef.current = requestAnimationFrame(animate);

    // Cleanup on unmount
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [scrollRef, containerWidth, cellWidth, itemsPerSet, sets, getCurrentValue, getPreciseTime, isAnimating]);

  return { currentValue };
};
