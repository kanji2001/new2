import { useMemo } from 'react';

/**
 * Generic hook to generate repeating data array
 * @param totalItems - Total number of items to generate
 * @param itemsPerSet - Number of items per set (e.g., 60 seconds, 24 hours)
 * @param startValue - Starting value (default 0)
 * @param transform - Optional transformation function for each value
 * @returns Memoized array of data
 */
export const useGenericData = <T = number>(
  totalItems: number,
  itemsPerSet: number,
  startValue: number = 0,
  transform?: (value: number) => T
): T[] => {
  return useMemo(() => {
    return Array.from({ length: totalItems }, (_, i) => {
      const value = (i % itemsPerSet) + startValue;
      return transform ? transform(value) : (value as T);
    });
  }, [totalItems, itemsPerSet, startValue, transform]);
};
