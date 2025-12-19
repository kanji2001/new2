import React from 'react';
import { CELL_WIDTH } from '../constants';
import { TimeCellProps } from '../types';
import { BaseCell } from './BaseCell';

/**
 * TimeCell Component
 * Displays a single second cell in the timeline
 */
export const TimeCell: React.FC<TimeCellProps> = React.memo(({ second, isActive, onClick }) => {
  return (
    <BaseCell width={CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {second.toString().padStart(2, '0')}
    </BaseCell>
  );
});

TimeCell.displayName = 'TimeCell';
