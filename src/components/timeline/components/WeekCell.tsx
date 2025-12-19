import React from 'react';
import { WEEK_CELL_WIDTH } from '../constants';
import { BaseCell } from './BaseCell';

interface WeekCellProps {
  week: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * WeekCell Component
 * Displays a single week cell in the timeline (ISO week number 1-52/53)
 */
export const WeekCell: React.FC<WeekCellProps> = React.memo(({ week, isActive, onClick }) => {
  return (
    <BaseCell width={WEEK_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      Week-{week.toString().padStart(2, '0')}
    </BaseCell>
  );
});

WeekCell.displayName = 'WeekCell';
