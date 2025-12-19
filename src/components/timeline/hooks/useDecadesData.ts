import { DECADE_SETS } from '../constants';
import { useGenericData } from './useGenericData';

const BASE_DECADE = 2000;
const DECADES_PER_SET = 10;

/**
 * Hook to generate decades data array
 * Creates an array of decades repeated DECADE_SETS times for infinite scrolling
 * Shows decades from 2000s to 2090s
 */
export const useDecadesData = (): number[] => {
  const totalCells = DECADE_SETS * DECADES_PER_SET;
  return useGenericData(totalCells, DECADES_PER_SET, 0, (val) => BASE_DECADE + (val * 10));
};
