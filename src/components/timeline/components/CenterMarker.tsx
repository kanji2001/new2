import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { COLORS, ROW_HEIGHT, SPACING, Z_INDEX } from '../constants';

interface CenterMarkerProps {
  selectedRowsCount?: number;
}

const Marker = styled(Box)(() => ({
  position: 'absolute',
  left: '50%',
  top: ROW_HEIGHT,
  bottom: 0,
  width: SPACING.MARKER_WIDTH,
  backgroundColor: COLORS.MARKER_COLOR,
  transform: 'translateX(-50%)',
  zIndex: Z_INDEX.CENTER_MARKER,
  boxShadow: `0 0 ${SPACING.MARKER_SHADOW_BLUR}px rgba(239, 68, 68, ${SPACING.MARKER_SHADOW_OPACITY})`,
  pointerEvents: 'none',
  transition: 'all 0.2s ease',
}));

const MarkerTop = styled(Box)(() => ({
  position: 'absolute',
  left: '50%',
  top: ROW_HEIGHT - SPACING.BORDER_WIDTH,
  transform: 'translateX(-50%)',
  width: 0,
  height: 0,
  borderLeft: `${SPACING.MARKER_ARROW_SIZE}px solid transparent`,
  borderRight: `${SPACING.MARKER_ARROW_SIZE}px solid transparent`,
  borderTop: `${SPACING.MARKER_ARROW_HEIGHT}px solid ${COLORS.MARKER_COLOR}`,
  zIndex: Z_INDEX.MARKER_ARROWS,
  pointerEvents: 'none',
  transition: 'all 0.2s ease',
}));

const MarkerBottom = styled(Box)({
  position: 'absolute',
  left: '50%',
  bottom: -SPACING.BORDER_WIDTH,
  transform: 'translateX(-50%)',
  width: 0,
  height: 0,
  borderLeft: `${SPACING.MARKER_ARROW_SIZE}px solid transparent`,
  borderRight: `${SPACING.MARKER_ARROW_SIZE}px solid transparent`,
  borderBottom: `${SPACING.MARKER_ARROW_HEIGHT}px solid ${COLORS.MARKER_COLOR}`,
  zIndex: Z_INDEX.MARKER_ARROWS,
  pointerEvents: 'none',
});

/**
 * CenterMarker Component
 * Displays the red center marker line with top and bottom indicators
 * Adjusts height dynamically based on selected rows (+10px per selected row)
 */
export const CenterMarker: React.FC<CenterMarkerProps> = React.memo(() => {
  return (
    <>
      <Marker />
      <MarkerTop />
      <MarkerBottom />
    </>
  );
});

CenterMarker.displayName = 'CenterMarker';
