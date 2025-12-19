import React from 'react';
import { MINUTE_CELL_WIDTH } from '../constants';
import { BaseCell } from './BaseCell';

interface MinuteCellProps {
  minute: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * MinuteCell Component
 * Displays a single minute cell in the timeline (1.25x width of second cells)
 */
export const MinuteCell: React.FC<MinuteCellProps> = React.memo(({ minute, isActive, onClick }) => {
  return (
    <BaseCell width={MINUTE_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {minute.toString().padStart(2, '0')}
    </BaseCell>
  );
});

MinuteCell.displayName = 'MinuteCell';
