import { MutableRefObject, useCallback } from 'react';
import { CELL_WIDTH, SECOND_SETS, SECONDS_PER_SET } from '../constants';
import { useGenericAnimation } from './useGenericAnimation';

export interface UseTimelineAnimationParams {
  scrollRef: MutableRefObject<HTMLDivElement | null>;
  containerWidth: number;
  cellWidth?: number; // Optional cell width override (defaults to CELL_WIDTH)
  isAnimating?: boolean;
}

export interface UseTimelineAnimationReturn {
  currentSecond: number;
}

/**
 * Hook to manage timeline smooth scrolling animation
 * Uses requestAnimationFrame for 60fps performance
 * @param params - Animation parameters
 * @returns Current second state
 */
export const useTimelineAnimation = ({
  scrollRef,
  containerWidth,
  cellWidth = CELL_WIDTH,
  isAnimating = true,
}: UseTimelineAnimationParams): UseTimelineAnimationReturn => {
  const getCurrentValue = useCallback(() => new Date().getSeconds(), []);
  const getPreciseTime = useCallback((date: Date) => {
    const seconds = date.getSeconds();
    const milliseconds = date.getMilliseconds();
    return seconds + milliseconds / 1000;
  }, []);

  const { currentValue } = useGenericAnimation({
    scrollRef,
    containerWidth,
    cellWidth,
    itemsPerSet: SECONDS_PER_SET,
    sets: SECOND_SETS,
    getCurrentValue,
    getPreciseTime,
    isAnimating,
  });

  return { currentSecond: currentValue };
};
