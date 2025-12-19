import React from 'react';
import { Box, Typography, ButtonGroup, Button, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import { PlayArrow, Pause } from '@mui/icons-material';
import { COLORS, ROW_HEIGHT, SPACING, Z_INDEX, HEADER_TYPOGRAPHY, ZOOM_LEVELS, type ZoomLevel } from '../constants';

const HeaderContainer = styled(Box)(() => ({
  position: 'relative',
  width: '100%',
  height: ROW_HEIGHT,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingLeft: 16,
  paddingRight: 16,
  backgroundColor: COLORS.INACTIVE_CELL_BG,
  borderBottom: `${SPACING.BORDER_WIDTH_THICK}px solid ${COLORS.BORDER_COLOR}`,
  zIndex: Z_INDEX.HEADER,
}));

const HeaderTitle = styled(Typography)({
  fontSize: HEADER_TYPOGRAPHY.FONT_SIZE,
  fontWeight: HEADER_TYPOGRAPHY.FONT_WEIGHT,
  color: COLORS.INACTIVE_CELL_TEXT,
  textTransform: 'uppercase',
  letterSpacing: HEADER_TYPOGRAPHY.LETTER_SPACING,
});

const ZoomButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'isActive'
})<{ isActive?: boolean }>(({ isActive }) => ({
  fontSize: '0.75rem',
  fontWeight: isActive ? 700 : 500,
  padding: '4px 12px',
  minWidth: 'auto',
  textTransform: 'uppercase',
  backgroundColor: isActive ? COLORS.ACTIVE_CELL_BG : 'transparent',
  color: isActive ? COLORS.ACTIVE_CELL_TEXT : COLORS.INACTIVE_CELL_TEXT,
  border: `1px solid ${COLORS.BORDER_COLOR}`,
  '&:hover': {
    backgroundColor: isActive ? COLORS.ACTIVE_CELL_BG : 'rgba(0, 0, 0, 0.05)',
  },
}));

interface TimelineHeaderProps {
  zoomLevel: ZoomLevel;
  onZoomChange: (level: ZoomLevel) => void;
  isAnimating: boolean;
  onToggleAnimation: () => void;
}

/**
 * TimelineHeader Component
 * Displays the header bar with zoom level controls (Micro, Meso, Macro, All)
 */
export const TimelineHeader: React.FC<TimelineHeaderProps> = React.memo(({ 
  zoomLevel, 
  onZoomChange,
  isAnimating,
  onToggleAnimation 
}) => {
  return (
    <HeaderContainer className="timeline-header">
      <HeaderTitle>Timeline</HeaderTitle>
      
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <IconButton
          size="small"
          onClick={onToggleAnimation}
          sx={{
            color: isAnimating ? COLORS.ACTIVE_CELL_BG : COLORS.INACTIVE_CELL_TEXT,
            border: `1px solid ${COLORS.BORDER_COLOR}`,
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.05)',
            },
          }}
        >
          {isAnimating ? <Pause /> : <PlayArrow />}
        </IconButton>
        
        <ButtonGroup size="small" variant="outlined">
          {(Object.keys(ZOOM_LEVELS) as ZoomLevel[]).map((level) => (
            <ZoomButton
              key={level}
              isActive={zoomLevel === level}
              onClick={() => onZoomChange(level)}
            >
              {ZOOM_LEVELS[level].label}
            </ZoomButton>
          ))}
        </ButtonGroup>
      </Box>
    </HeaderContainer>
  );
});

TimelineHeader.displayName = 'TimelineHeader';
