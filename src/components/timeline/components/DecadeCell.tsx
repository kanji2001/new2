import React from 'react';
import { DECADE_CELL_WIDTH } from '../constants';
import { BaseCell } from './BaseCell';

interface DecadeCellProps {
  decade: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * DecadeCell Component
 * Displays a single decade cell in the timeline (1.25x width of year cells)
 * Shows decade in format "2020s"
 */
export const DecadeCell: React.FC<DecadeCellProps> = React.memo(({ decade, isActive, onClick }) => {
  return (
    <BaseCell width={DECADE_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {decade}s
    </BaseCell>
  );
});

DecadeCell.displayName = 'DecadeCell';
