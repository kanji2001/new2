import { CENTURY_SETS } from '../constants';
import { useGenericData } from './useGenericData';

const BASE_CENTURY = 20;
const CENTURIES_PER_SET = 10;

/**
 * Hook to generate centuries data array
 * Creates an array of centuries repeated CENTURY_SETS times for infinite scrolling
 * Shows centuries 20th-29th (1900s-2800s)
 */
export const useCenturiesData = (): number[] => {
  const totalCells = CENTURY_SETS * CENTURIES_PER_SET;
  return useGenericData(totalCells, CENTURIES_PER_SET, BASE_CENTURY);
};
