import React from 'react';
import { MONTH_CELL_WIDTH, MONTH_NAMES } from '../constants';
import { BaseCell } from './BaseCell';

interface MonthCellProps {
  month: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * MonthCell Component
 * Displays a single month cell in the timeline (1.25x width of week cells)
 * Shows month names (January-December)
 */
export const MonthCell: React.FC<MonthCellProps> = React.memo(({ month, isActive, onClick }) => {
  const monthName = MONTH_NAMES[month - 1] || 'January';
  
  return (
    <BaseCell width={MONTH_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {monthName}
    </BaseCell>
  );
});

MonthCell.displayName = 'MonthCell';
