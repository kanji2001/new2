import { useCallback } from 'react';
import { Box } from '@mui/material';
import { Timeline } from '../components/timeline';
import { GanttGrid } from '../components/gantt/GanttGrid';
import { GanttProvider, useGantt } from '../context/GanttContext';

function GanttPageContent() {
  const { setTimelineScrollLeft, setCellWidth } = useGantt();

  /**
   * Callback from FooterTimeLine to sync scroll position with grid
   * @param scrollLeft - Horizontal scroll position from timeline
   * @param topRowId - ID of the currently active/visible timeline row
   * @param cellWidth - Current cell width of the timeline
   */
  const handleTopRowScrollChange = useCallback(
    (scrollLeft: number, _topRowId: string, cellWidth: number) => {
      setTimelineScrollLeft(scrollLeft);
      setCellWidth(cellWidth);
    },
    [setTimelineScrollLeft, setCellWidth]
  );

  return (
    <Box sx={{ minHeight: '100%', position: 'relative' }}>
      {/* Gantt grid fills area between header and timeline */}
      <GanttGrid />

      {/* Fixed footer timeline - height auto-calculated based on zoom level */}
      <Box
        className="gantt-timeline"
        sx={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          borderTop: '1px solid #e2e8f0',
          background: 'transparent',
          zIndex: 1400,
        }}
      >
        <Timeline onTopRowScrollChange={handleTopRowScrollChange} />
      </Box>
    </Box>
  );
}

export default function GanttPage() {
  return (
    <GanttProvider>
      <GanttPageContent />
    </GanttProvider>
  );
}
