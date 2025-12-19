import React from 'react';
import { YEAR_CELL_WIDTH } from '../constants';
import { BaseCell } from './BaseCell';

interface YearCellProps {
  year: number;
  isActive: boolean;
  onClick?: () => void;
}

/**
 * YearCell Component
 * Displays a single year cell in the timeline (1.25x width of month cells)
 * Shows full year (e.g., 2025)
 */
export const YearCell: React.FC<YearCellProps> = React.memo(({ year, isActive, onClick }) => {
  return (
    <BaseCell width={YEAR_CELL_WIDTH} isActive={isActive} onClick={onClick}>
      {year}
    </BaseCell>
  );
});

YearCell.displayName = 'YearCell';
