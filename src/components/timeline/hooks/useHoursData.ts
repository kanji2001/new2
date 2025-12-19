import { HOURS_PER_SET, TOTAL_HOUR_CELLS } from '../constants';
import { useGenericData } from './useGenericData';

/**
 * Hook to generate hour data array
 * Creates an array of hours (0-23) repeated SECOND_SETS times for infinite scrolling
 */
export const useHoursData = (): number[] => {
  return useGenericData(TOTAL_HOUR_CELLS, HOURS_PER_SET);
};
