import React from 'react';
import { CENTURY_CELL_WIDTH, getOrdinalSuffix } from '../constants';
import { BaseCell } from './BaseCell';

interface CenturyCellProps {
  century: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * CenturyCell Component
 * Displays a single century cell in the timeline (1.25x width of decade cells)
 * Shows century in format "21st" (for 2000s)
 */
export const CenturyCell: React.FC<CenturyCellProps> = React.memo(({ century, isActive, onClick }) => {
  return (
    <BaseCell width={CENTURY_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {getOrdinalSuffix(century)}
    </BaseCell>
  );
});

CenturyCell.displayName = 'CenturyCell';
