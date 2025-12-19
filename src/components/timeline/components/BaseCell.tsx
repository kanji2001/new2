import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { COLORS, ANIMATION, CELL_TYPOGRAPHY } from '../constants';

interface BaseCellProps {
  width: number;
  isActive: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

const StyledCell = styled(Box, { shouldForwardProp: (prop) => prop !== 'active' && prop !== 'cellWidth' })<{
  active: boolean;
  cellWidth: number;
}>(({ active, cellWidth }) => ({
  width: `${cellWidth}px`,
  height: '100%',
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  borderRight: `1px solid ${COLORS.BORDER_COLOR}`,
  backgroundColor: active ? COLORS.ACTIVE_CELL_BG : COLORS.INACTIVE_CELL_BG,
  color: active ? COLORS.ACTIVE_CELL_TEXT : COLORS.INACTIVE_CELL_TEXT,
  transition: `background-color ${ANIMATION.TRANSITION_DURATION} ${ANIMATION.TRANSITION_EASING}, color ${ANIMATION.TRANSITION_DURATION} ${ANIMATION.TRANSITION_EASING}`,
  boxSizing: 'border-box',
  cursor: 'pointer',
  '&:hover': {
    opacity: 0.8,
  },
}));

const CellText = styled(Typography)({
  fontSize: CELL_TYPOGRAPHY.FONT_SIZE,
  fontWeight: CELL_TYPOGRAPHY.FONT_WEIGHT,
  fontFamily: CELL_TYPOGRAPHY.FONT_FAMILY,
  lineHeight: CELL_TYPOGRAPHY.LINE_HEIGHT,
});

/**
 * BaseCell Component
 * Generic reusable cell component that all timeline cells should use
 * Follows DRY principle by centralizing common cell styling and behavior
 */
export const BaseCell: React.FC<BaseCellProps> = React.memo(({ width, isActive, children, onClick }) => {
  return (
    <StyledCell active={isActive} cellWidth={width} onClick={onClick}>
      <CellText>{children}</CellText>
    </StyledCell>
  );
});

BaseCell.displayName = 'BaseCell';
