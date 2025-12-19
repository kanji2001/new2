/**
 * GanttTaskBars Component
 * Renders task bars synchronized with timeline
 * 
 * 🚨 CORE RULE: Bars are positioned relative to currentTime (center marker).
 * Uses calculateBarPosition() which matches the old system's time-to-pixel formula.
 */

import { useMemo } from 'react';
import { Box, Tooltip, Typography } from '@mui/material';
import { calculateBarPosition, getCellWidthMultiplier, darkenColor } from './barCalculations';
import { GanttBarData } from './dummyData';
import { useGantt } from '../../context/GanttContext';

const SIDEBAR_WIDTH = 280;
const ROW_HEIGHT = 60;
const BASE_CELL_WIDTH = 40;

interface GanttTaskBarsProps {
  tasks: GanttBarData[];
  visibleTasks: GanttBarData[];
  currentTime: Date;
  timeUnit: string;
  scrollTop: number;
}

export function GanttTaskBars({
  tasks,
  visibleTasks,
  currentTime,
  timeUnit,
  scrollTop,
}: GanttTaskBarsProps) {
  const { cellWidth } = useGantt();
  
  // Calculate actual cell width with multiplier for time unit
  // Matches old system: actualCellWidth = cellWidth * getCellWidthMultiplier(activeTimeUnit)
  const actualCellWidth = useMemo(
    () => cellWidth * getCellWidthMultiplier(timeUnit),
    [cellWidth, timeUnit]
  );

  // Create mapping of task ID to visible index
  const taskIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    visibleTasks.forEach((task, index) => {
      map.set(task.id, index);
    });
    return map;
  }, [visibleTasks]);

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: `${SIDEBAR_WIDTH}px`,
        right: 0,
        height: `${visibleTasks.length * ROW_HEIGHT}px`,
        pointerEvents: 'auto',
        zIndex: 50,
        transform: `translateY(-${scrollTop}px)`,
      }}
    >
      {visibleTasks.map((task) => {
        // Calculate bar position relative to currentTime (center marker)
        // This matches the old system's formula: startOffset = ((startTime - now) / unitDuration) * actualCellWidth
        const barPos = calculateBarPosition(
          task.startDate,
          task.endDate,
          currentTime,
          timeUnit,
          actualCellWidth
        );

        if (!barPos) return null;

        const { startOffset, barWidth } = barPos;
        const visibleIndex = taskIndexMap.get(task.id) ?? 0;

        // Color and styling
        const baseColor = task.color;
        const overlayColor = darkenColor(baseColor, 0.18);
        const progress = Math.max(0, Math.min(100, task.progress));

        // Position: Fixed relative to center marker (50%)
        // This matches the old system: calc(50% + ${startOffset}px - ${SIDEBAR_WIDTH / 2}px)
        const barLeft = `calc(50% + ${startOffset}px - ${SIDEBAR_WIDTH / 2}px)`;
        const barTop = `${visibleIndex * ROW_HEIGHT}px`;

        const tooltipContent = (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
              {task.name}
            </Typography>
            <Typography variant="caption" display="block">
              Start: {task.startDate}
            </Typography>
            <Typography variant="caption" display="block">
              End: {task.endDate}
            </Typography>
            <Typography variant="caption" display="block">
              Progress: {progress}%
            </Typography>
          </Box>
        );

        return (
          <Tooltip key={task.id} title={tooltipContent} arrow>
            <Box
              sx={{
                position: 'absolute',
                left: barLeft,
                top: barTop,
                width: `${barWidth}px`,
                height: ROW_HEIGHT - 8,
                bgcolor: baseColor,
                borderRadius: '4px',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                paddingLeft: 1,
                overflow: 'hidden',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              {/* Progress fill overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: `${progress}%`,
                  height: '100%',
                  bgcolor: overlayColor,
                  borderRadius: '4px',
                  zIndex: 1,
                  transition: 'width 0.3s ease',
                }}
              />

              {/* Task name - only if bar is wide enough */}
              {barWidth > 80 && (
                <Typography
                  variant="caption"
                  sx={{
                    color: '#ffffff',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    zIndex: 2,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '80%',
                  }}
                >
                  {task.name}
                </Typography>
              )}
            </Box>
          </Tooltip>
        );
      })}
    </Box>
  );
}
