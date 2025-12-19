import React from 'react';
import { HOUR_CELL_WIDTH } from '../constants';
import { BaseCell } from './BaseCell';

interface HourCellProps {
  hour: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * HourCell Component
 * Displays a single hour cell in the timeline (1.25x width of minute cells)
 */
export const HourCell: React.FC<HourCellProps> = React.memo(({ hour, isActive, onClick }) => {
  return (
    <BaseCell width={HOUR_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {hour.toString().padStart(2, '0')}
    </BaseCell>
  );
});

HourCell.displayName = 'HourCell';
