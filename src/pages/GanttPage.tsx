import { useCallback, useRef, useEffect } from 'react';
import { Box } from '@mui/material';
import { Timeline } from '../components/timeline';
import { GanttGrid } from '../components/gantt/GanttGrid';
import { GanttProvider, useGantt } from '../context/GanttContext';
import { useTimelineTime, TimelineTimeProvider, type TimeUnit } from '../context/TimelineTimeContext';

function GanttPageContent() {
  const { setTimelineScrollLeft, setCellWidth } = useGantt();
  
  // 🚨 TIMELINE TIME CONTEXT - Absolute time authority
  const {
    pxPerMs,
    containerWidth,
    setVisibleStartTime,
    setScale,
    setContainerWidth,
    setPxPerMs,
  } = useTimelineTime();
  
  // Track center time (fixed - represents the time at the center marker)
  const centerTimeRef = useRef<number>(new Date(2025, 11, 19, 11, 7, 0).getTime());
  
  // Track previous translateX to calculate delta
  const prevTranslateXRef = useRef<number | null>(null);

  // Initialize visibleStartTime once
  useEffect(() => {
    const initialPxPerMs = pxPerMs || (117.1875 / (24 * 60 * 60 * 1000));
    const initialVisibleStartTime = centerTimeRef.current - (containerWidth / 2) / initialPxPerMs;
    setVisibleStartTime(initialVisibleStartTime);
  }, []); // Only run once on mount

  /**
   * 🚨 FORMAL TIME BRIDGE: Convert Timeline translateX → TimelineContext.visibleStartTime
   * 
   * This is the ONLY place where Timeline movement is converted to absolute time.
   * 
   * PRINCIPLE: translateX represents pixel movement of time under a fixed viewport.
   * 
   * Algorithm:
   *   1. deltaTranslateX = translateX - prevTranslateX
   *   2. deltaMs = translateX / pxPerMs (pixel movement → time movement)
   *   3. visibleStartTime = baseStartTime - deltaMs
   * 
   * The center marker time stays constant.
   * 
   * @param translateX - Pixel displacement of timeline track (from translate3d)
   * @param topRowId - ID of the top visible timeline row
   * @param cellWidth - Current cell width of the timeline row
   */
  const handleTopRowScrollChange = useCallback(
    (translateX: number, topRowId: string, cellWidth: number) => {
      // Update GanttContext for grid sync (existing behavior)
      setTimelineScrollLeft(translateX);
      setCellWidth(cellWidth);
      
      // Map timeline row IDs to time units
      const timeUnitMap: Record<string, TimeUnit> = {
        'seconds': 'second',
        'minutes': 'minute',
        'hours': 'hour',
        'dates': 'day',
        'weeks': 'week',
        'months': 'month',
        'years': 'year',
        'decades': 'decade',
        'centuries': 'century',
      };
      
      const mappedUnit = timeUnitMap[topRowId] || 'day';
      setScale(mappedUnit);

      // Calculate pxPerMs from actual cellWidth from timeline
      const msPerUnit: Record<TimeUnit, number> = {
        'second': 1000,
        'minute': 60 * 1000,
        'hour': 60 * 60 * 1000,
        'day': 24 * 60 * 60 * 1000,
        'week': 7 * 24 * 60 * 60 * 1000,
        'month': 30 * 24 * 60 * 60 * 1000,
        'year': 365 * 24 * 60 * 60 * 1000,
        'decade': 10 * 365 * 24 * 60 * 60 * 1000,
        'century': 100 * 365 * 24 * 60 * 60 * 1000,
      };
      
      const currentPxPerMs = cellWidth / msPerUnit[mappedUnit];
      setPxPerMs(currentPxPerMs);
      
      // Update container width if needed
      const timelineContainer = document.querySelector('.gantt-timeline');
      if (timelineContainer) {
        const width = timelineContainer.getBoundingClientRect().width;
        if (width > 0 && width !== containerWidth) {
          setContainerWidth(width);
        }
      }

      // 🎯 FORMAL TIME BRIDGE: Convert translateX → visibleStartTime
      // 
      // translateX is pixel movement of the timeline track.
      // Convert to time movement: deltaMs = translateX / pxPerMs
      // Update visibleStartTime: visibleStartTime = baseStartTime - deltaMs
      // 
      // Keep center marker time constant.
      
      const isFirstCall = prevTranslateXRef.current === null;
      
      if (isFirstCall) {
        // First call: Initialize based on center time
        prevTranslateXRef.current = translateX;
        const currentCenterTime = centerTimeRef.current;
        const newVisibleStartTime = currentCenterTime - (containerWidth / 2) / currentPxPerMs;
        setVisibleStartTime(newVisibleStartTime);
        return;
      }
      
      // Subsequent calls: Calculate time delta from translateX movement
      const deltaTranslateX = translateX - prevTranslateXRef.current;
      prevTranslateXRef.current = translateX;
      
      // Convert pixel movement to time movement
      // translateX increase = timeline moved left = earlier time visible = visibleStartTime decreases
      const deltaMs = deltaTranslateX / currentPxPerMs;
      
      // Update visibleStartTime
      // Negative because: translateX increase = earlier time = visibleStartTime decreases
      setVisibleStartTime((prev) => prev - deltaMs);
    },
    [
      setTimelineScrollLeft,
      setCellWidth,
      setScale,
      setPxPerMs,
      containerWidth,
      setContainerWidth,
      pxPerMs,
      setVisibleStartTime,
    ]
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
  // Initialize center time to match dummy data
  const initialCenterTime = new Date(2025, 11, 19, 11, 7, 0).getTime();
  
  return (
    <GanttProvider>
      <TimelineTimeProvider initialCenterTime={initialCenterTime}>
        <GanttPageContent />
      </TimelineTimeProvider>
    </GanttProvider>
  );
}
