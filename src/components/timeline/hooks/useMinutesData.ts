import { MINUTES_PER_SET, TOTAL_MINUTE_CELLS } from '../constants';
import { useGenericData } from './useGenericData';

/**
 * Hook to generate minute data array
 * Creates an array of minutes (0-59) repeated SECOND_SETS times for infinite scrolling
 */
export const useMinutesData = (): number[] => {
  return useGenericData(TOTAL_MINUTE_CELLS, MINUTES_PER_SET);
};
