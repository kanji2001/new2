import { MutableRefObject, useCallback } from 'react';
import { HOUR_CELL_WIDTH, SECOND_SETS, HOURS_PER_SET } from '../constants';
import { useGenericAnimation } from './useGenericAnimation';

export interface UseHourAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseHourAnimationReturn {
  currentHour: number;
}

/**
 * Hook to manage hour timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current hour (0-23)
 * @param params - Animation parameters
 * @returns Current hour state
 */
export const useHourAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseHourAnimationParams): UseHourAnimationReturn => {
  const getCurrentValue = useCallback(() => new Date().getHours(), []);
  const getPreciseTime = useCallback((date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const milliseconds = date.getMilliseconds();
    return hours + (minutes + (seconds + milliseconds / 1000) / 60) / 60;
  }, []);

  const { currentValue } = useGenericAnimation({
    scrollRef,
    containerWidth,
    cellWidth: HOUR_CELL_WIDTH,
    itemsPerSet: HOURS_PER_SET,
    sets: SECOND_SETS,
    getCurrentValue,
    getPreciseTime,
    isAnimating,
  });

  return { currentHour: currentValue };
};
