/**
 * TimelineGrid Component
 * Renders a grid that aligns with the footer timeline's time unit cells
 * Synchronized with timeline scroll position
 * 
 * @component
 */

import { useRef, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useGantt } from '../../context/GanttContext';

export interface TimelineGridProps {
  /** Height of the content area */
  contentHeight: number;
  
  /** Callback when grid scrolls vertically */
  onVerticalScroll?: (scrollTop: number) => void;
}

/**
 * TimelineGrid Component
 * Creates vertical and horizontal grid lines aligned with the footer timeline cells
 */
export function TimelineGrid({
  contentHeight,
  onVerticalScroll,
}: TimelineGridProps) {
  const { cellWidth, timelineScrollLeft: scrollLeft, visibleRowCount: rowCount } = useGantt();
  const gridWrapperRef = useRef<HTMLDivElement>(null);
  const gridScrollContainerRef = useRef<HTMLDivElement>(null);
  const [effectiveContentHeight, setEffectiveContentHeight] = useState<number>(
    contentHeight || window.innerHeight
  );
  // Calculate infinite scroll pattern (matching timeline's 7 duplicate sets of 60 seconds)
  const DUPLICATES = 7; // 7 duplicate sets like timeline
  const itemsPerSet = 60; // 60 seconds per set (matches timeline)
  const totalCells = itemsPerSet * DUPLICATES; // 7 * 60 = 420 cells
  
  // Calculate the total width needed for all cells (including duplicates)
  const totalWidth = cellWidth * totalCells;
  
  // Fixed grid row height of 60px (updated per request)
  const gridRowHeight = 60;
  
  // Use provided rowCount instead of calculating from height
  const numberOfRows = rowCount;
  // Determine vertical lines height so lines remain continuous even when rows are collapsed.
  // Use the greater of the calculated rows height and the visible container height.
  const verticalLinesHeight = Math.max(numberOfRows * gridRowHeight, effectiveContentHeight || 0);

  // Sync grid horizontal scroll with footer timeline using GPU-accelerated transform
  useEffect(() => {
    if (gridWrapperRef.current) {
      // Use translate3d for GPU acceleration, matching footer timeline behavior
      gridWrapperRef.current.style.transform = `translate3d(-${scrollLeft}px, 0, 0)`;
    }
  }, [scrollLeft]);

  // Recalculate effective content height (accounts for header + timeline + timeline header)
  useEffect(() => {
    const recalc = () => {
      // header bottom
      let headerBottom = 0;
      const headerEl = document.querySelector('header') as HTMLElement | null;
      if (headerEl) {
        headerBottom = headerEl.getBoundingClientRect().bottom;
      } else {
        headerBottom = 72;
      }

      // timeline wrapper height
      let timelineHeight = 0;
      const tl = document.querySelector('.gantt-timeline') as HTMLElement | null;
      if (tl) {
        timelineHeight = tl.getBoundingClientRect().height;
      } else {
        timelineHeight = 120;
      }

      // timeline header (may be rendered outside the timeline wrapper)
      const timelineHeader = document.querySelector('.timeline-header') as HTMLElement | null;
      if (timelineHeader) {
        if (!tl || (tl && !tl.contains(timelineHeader))) {
          timelineHeight += timelineHeader.getBoundingClientRect().height;
        }
      }

      const newHeight = Math.max(0, window.innerHeight - headerBottom - timelineHeight);
      setEffectiveContentHeight(Math.round(newHeight));
    };

    recalc();
    window.addEventListener('resize', recalc);
    const mo = new MutationObserver(recalc);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener('resize', recalc);
      mo.disconnect();
    };
  }, []);

  // Handle vertical scroll
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (onVerticalScroll) {
      onVerticalScroll(e.currentTarget.scrollTop);
    }
  };

  return (
    <Box
      ref={gridScrollContainerRef}
      onScroll={handleScroll}
      sx={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: effectiveContentHeight || '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
        zIndex: 1, // Below center marker but above background
      }}
    >
      {/* Top boundary line (black). Bottom boundary removed per request. */}
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 2,
          backgroundColor: '#000000',
          zIndex: 1250,
          pointerEvents: 'none',
        }}
      />
      {/* Grid container with horizontal scroll sync */}
      <Box
        ref={gridWrapperRef}
        sx={{
          position: 'relative',
          width: totalWidth,
          height: verticalLinesHeight,
          minHeight: '100%',
          willChange: 'transform',
        }}
      >
        {/* Vertical grid lines (columns) - infinite scrolling pattern */}
        <Box
          sx={{
            position: 'absolute',
            display: 'flex',
            height: '100%',
            top: 0,
            left: 0,
          }}
        >
          {Array.from({ length: totalCells }, (_, index) => {
            // Calculate which set and position within set
            const setIndex = Math.floor(index / itemsPerSet);
            const positionInSet = index % itemsPerSet;
            
            return (
              <Box
                key={`${setIndex}-${positionInSet}`}
                sx={{
                  width: cellWidth,
                  height: verticalLinesHeight,
                  borderRight: '1px solid rgba(0, 0, 0, 0.5)',
                  flexShrink: 0,
                  // Highlight every 5th cell (like 5-second intervals)
                  ...(positionInSet % 5 === 0 && {
                    borderRightWidth: '2px',
                    opacity: 0.8,
                  }),
                  // Highlight every 10th cell (like 10-second intervals)
                  ...(positionInSet % 10 === 0 && {
                    borderRightWidth: '2px',
                    opacity: 1,
                  }),
                }}
              />
            );
          })}
        </Box>
        
        {/* Horizontal grid lines (rows) */}
        {Array.from({ length: numberOfRows }, (_, rowIndex) => (
          <Box
            key={`row-${rowIndex}`}
            sx={{
              position: 'absolute',
              top: rowIndex * gridRowHeight,
              left: 0,
              width: '100%',
              height: gridRowHeight,
              borderBottom: '1px solid rgba(0, 0, 0, 0.5)',
              pointerEvents: 'none',
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
