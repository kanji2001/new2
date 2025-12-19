import { useMemo } from 'react';
import { getWeeksInYear, getTotalWeekCells } from '../constants';
import { useGenericData } from './useGenericData';

/**
 * Hook to generate weeks data array
 * Creates an array of week numbers (1-52 or 1-53) repeated SECOND_SETS times for infinite scrolling
 * Dynamically calculates weeks based on current year
 */
export const useWeeksData = (): number[] => {
  const params = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const weeksInYear = getWeeksInYear(year);
    const totalCells = getTotalWeekCells(year);
    return { totalCells, weeksInYear };
  }, []);

  return useGenericData(params.totalCells, params.weeksInYear, 1);
};
