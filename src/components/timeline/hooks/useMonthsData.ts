import { MONTH_SETS } from '../constants';
import { useGenericData } from './useGenericData';

const MONTHS_PER_YEAR = 12;

/**
 * Hook to generate months data array
 * Creates an array of months (1-12) repeated MONTH_SETS times for infinite scrolling
 */
export const useMonthsData = (): number[] => {
  const totalCells = MONTH_SETS * MONTHS_PER_YEAR;
  return useGenericData(totalCells, MONTHS_PER_YEAR, 1);
};
