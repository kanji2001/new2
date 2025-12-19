import { YEAR_SETS } from '../constants';
import { useGenericData } from './useGenericData';

const BASE_YEAR = 2020;
const YEARS_PER_SET = 10;

/**
 * Hook to generate years data array
 * Creates an array of years repeated YEAR_SETS times for infinite scrolling
 * Shows a range of years (2020-2029 cycling)
 */
export const useYearsData = (): number[] => {
  const totalCells = YEAR_SETS * YEARS_PER_SET;
  return useGenericData(totalCells, YEARS_PER_SET, BASE_YEAR);
};
