import { TOTAL_CELLS, SECONDS_PER_SET } from '../constants';
import { useGenericData } from './useGenericData';

/**
 * Hook to generate second data array
 * Memoized to prevent unnecessary recalculations
 * @returns Array of seconds [0-59] repeated across all sets
 */
export const useSecondsData = (): number[] => {
  return useGenericData(TOTAL_CELLS, SECONDS_PER_SET);
};
