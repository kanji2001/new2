import { useEffect, useState, useMemo } from 'react';
import { Box } from '@mui/material';
import { TimelineGrid } from './TimelineGrid';
import { GanttSidebar } from './GanttSidebar';
import { GanttTaskBars } from './GanttTaskBars';
import { useGantt } from '../../context/GanttContext';
import { GANTT_DUMMY_DATA, GanttBarData } from './dummyData';

export function GanttGrid() {
  const { setScrollTop, visibleTasks, scrollTop, cellWidth } = useGantt();
  const [style, setStyle] = useState<{ top: number; bottom: number }>({ top: 0, bottom: 0 });
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Update currentTime regularly (like old system - every 100ms)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 100);
    return () => clearInterval(interval);
  }, []);
  
  // Map visibleTasks (GanttTask[]) to GanttBarData[] for GanttTaskBars
  const visibleBarTasks = useMemo(() => {
    const visibleTaskIds = new Set(visibleTasks.map(t => t.id));
    return GANTT_DUMMY_DATA.filter(task => visibleTaskIds.has(task.id));
  }, [visibleTasks]);
  
  // Determine time unit from cellWidth (approximate mapping)
  const timeUnit = useMemo(() => {
    if (cellWidth <= 60) return 'second';
    if (cellWidth <= 75) return 'minute';
    if (cellWidth <= 93.75) return 'hour';
    if (cellWidth <= 117.1875) return 'day';
    if (cellWidth <= 146.484375) return 'week';
    if (cellWidth <= 183.10546875) return 'month';
    if (cellWidth <= 228.88183594) return 'year';
    if (cellWidth <= 286.10229492) return 'decade';
    return 'century';
  }, [cellWidth]);
  
  const handleVerticalScroll = (newScrollTop: number) => {
    setScrollTop(newScrollTop);
  };

  const recalc = () => {
    // Determine header bottom
    let headerBottom = 0;
    const headerEl = document.querySelector('header') as HTMLElement | null;
    if (headerEl) {
      const rect = headerEl.getBoundingClientRect();
      headerBottom = rect.bottom;
    } else {
      // fallback to an approximate header height
      headerBottom = 72;
    }

    // Determine timeline height (element with class .gantt-timeline)
    let timelineHeight = 0;
    const tl = document.querySelector('.gantt-timeline') as HTMLElement | null;
    if (tl) {
      const rect = tl.getBoundingClientRect();
      timelineHeight = rect.height;
    } else {
      // fallback height if timeline not yet mounted
      timelineHeight = 120;
    }

    // Also include the standalone timeline header if it exists outside the .gantt-timeline wrapper
    const timelineHeader = document.querySelector('.timeline-header') as HTMLElement | null;
    if (timelineHeader) {
      // If the header is NOT a descendant of the timeline wrapper, add its height
      if (!tl || (tl && !tl.contains(timelineHeader))) {
        const hRect = timelineHeader.getBoundingClientRect();
        timelineHeight += hRect.height;
      }
    }

    setStyle({ top: Math.round(headerBottom), bottom: Math.round(timelineHeight) });
  };

  useEffect(() => {
    recalc();
    window.addEventListener('resize', recalc);
    const mo = new MutationObserver(recalc);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener('resize', recalc);
      mo.disconnect();
    };
  }, []);

  // Calculate content height for grid
  const contentHeight = window.innerHeight - style.top - style.bottom;

  return (
    <Box
      id="gantt-grid"
      sx={{
        position: 'fixed',
        left: 0,
        right: 0,
        top: `${style.top}px`,
        bottom: `${style.bottom}px`,
        bgcolor: '#ffffff',
        zIndex: 1200,
        overflow: 'hidden',
        m: 0,
        p: 0,
      }}
    >
      {/* Sidebar with task labels (uses context internally) */}
      <GanttSidebar />
      
      {/* Timeline grid aligned with footer cells (uses context internally) */}
      <TimelineGrid
        contentHeight={contentHeight}
        onVerticalScroll={handleVerticalScroll}
      />
      
      {/* Gantt task bars - positioned using timeToPx() from TimelineTimeContext */}
      <GanttTaskBars
        tasks={GANTT_DUMMY_DATA}
        visibleTasks={visibleBarTasks}
        currentTime={currentTime}
        timeUnit={timeUnit}
        scrollTop={scrollTop}
      />
      
      {/* Top boundary line (black). Bottom boundary removed per request. */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 2,
          backgroundColor: '#000000',
          zIndex: 1290,
          pointerEvents: 'none',
        }}
      />

      {/* Center marker line */}
      <Box
        sx={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: 2,
          backgroundColor: '#ef4444',
          transform: 'translateX(-50%)',
          zIndex: 1300,
          boxShadow: '0 0 8px rgba(239, 68, 68, 0.5)',
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
}
