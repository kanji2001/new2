import { MutableRefObject, useCallback } from 'react';
import { MINUTE_CELL_WIDTH, SECOND_SETS, MINUTES_PER_SET } from '../constants';
import { useGenericAnimation } from './useGenericAnimation';

export interface UseMinuteAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  isAnimating?: boolean;
}

export interface UseMinuteAnimationReturn {
  currentMinute: number;
}

/**
 * Hook to manage minute timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * Scrolls based on current minute (0-59)
 * @param params - Animation parameters
 * @returns Current minute state
 */
export const useMinuteAnimation = ({
  scrollRef,
  containerWidth,
  isAnimating = true,
}: UseMinuteAnimationParams): UseMinuteAnimationReturn => {
  const getCurrentValue = useCallback(() => new Date().getMinutes(), []);
  const getPreciseTime = useCallback((date: Date) => {
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const milliseconds = date.getMilliseconds();
    return minutes + (seconds + milliseconds / 1000) / 60;
  }, []);

  const { currentValue } = useGenericAnimation({
    scrollRef,
    containerWidth,
    cellWidth: MINUTE_CELL_WIDTH,
    itemsPerSet: MINUTES_PER_SET,
    sets: SECOND_SETS,
    getCurrentValue,
    getPreciseTime,
    isAnimating,
  });

  return { currentMinute: currentValue };
};
