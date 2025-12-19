import { useMemo } from 'react';
import { getDaysInMonth, getTotalDateCells } from '../constants';
import { useGenericData } from './useGenericData';

/**
 * Hook to generate dates data array
 * Creates an array of dates (1-28/29/30/31) repeated SECOND_SETS times for infinite scrolling
 * Dynamically calculates days based on current month and leap year
 */
export const useDatesData = (): number[] => {
  const params = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0-11
    const daysInMonth = getDaysInMonth(year, month);
    const totalCells = getTotalDateCells(year, month);
    return { totalCells, daysInMonth };
  }, []);

  return useGenericData(params.totalCells, params.daysInMonth, 1);
};
