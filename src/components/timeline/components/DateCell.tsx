import React from 'react';
import { DATE_CELL_WIDTH } from '../constants';
import { BaseCell } from './BaseCell';

interface DateCellProps {
  date: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * DateCell Component
 * Displays a single date cell in the timeline (1.25x width of hour cells)
 * Handles varying month lengths and leap years
 */
export const DateCell: React.FC<DateCellProps> = React.memo(({ date, isActive, onClick }) => {
  return (
    <BaseCell width={DATE_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {date}
    </BaseCell>
  );
});

DateCell.displayName = 'DateCell';
