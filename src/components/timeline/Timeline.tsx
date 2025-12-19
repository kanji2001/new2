import React, { useRef, useState, useMemo, useCallback, useEffect } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { TimelineProps } from './types';
import { COLORS, CELL_WIDTH, MINUTE_CELL_WIDTH, HOUR_CELL_WIDTH, DATE_CELL_WIDTH, WEEK_CELL_WIDTH, MONTH_CELL_WIDTH, YEAR_CELL_WIDTH, DECADE_CELL_WIDTH, CENTURY_CELL_WIDTH, ROW_LABEL_WIDTH, ROW_HEIGHT, SPACING, Z_INDEX, LABEL_TYPOGRAPHY, ROW_LABEL_STYLE, ZOOM_LEVELS, type ZoomLevel, type TimelineRow, getVisibleRowsFromClick } from './constants';
import { useContainerSize, useTimelineAnimation, useMinuteAnimation, useHourAnimation, useDateAnimation, useWeekAnimation, useMonthAnimation, useYearAnimation, useDecadeAnimation, useCenturyAnimation, useSecondsData, useMinutesData, useHoursData, useDatesData, useWeeksData, useMonthsData, useYearsData, useDecadesData, useCenturiesData } from './hooks';
import { CenterMarker, TimelineHeader, TimeCell, MinuteCell, HourCell, DateCell, WeekCell, MonthCell, YearCell, DecadeCell, CenturyCell } from './components';
import { withTimeline } from './context';

const TimelineContainer = styled(Box)<{ height: number }>(({ height }) => ({
  position: 'relative',
  width: '100%',
  height: `${height}px`,
  background: COLORS.BACKGROUND_GRADIENT,
  border: `${SPACING.BORDER_WIDTH}px solid ${COLORS.BORDER_COLOR}`,
  borderRadius: SPACING.BORDER_RADIUS,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  userSelect: 'none',
}));

const RowContainer = styled(Box, { shouldForwardProp: (prop) => prop !== 'isSelected' })<{
  isSelected: boolean;
}>(({ isSelected }) => ({
  position: 'relative',
  width: '100%',
  height: isSelected ? ROW_HEIGHT + 10 : ROW_HEIGHT,
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  borderBottom: `1px solid ${COLORS.BORDER_COLOR}`,
  transition: 'all 0.2s ease',
  '&:last-child': {
    borderBottom: 'none',
  },
}));

const RowLabel = styled(Box, { shouldForwardProp: (prop) => prop !== 'isSelected' })<{
  isSelected: boolean;
}>(({ isSelected }) => ({
  position: 'absolute',
  left: 0,
  top: 0,
  width: ROW_LABEL_WIDTH,
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: ROW_LABEL_STYLE.BACKGROUND_COLOR,
  borderRight: `${SPACING.BORDER_WIDTH_THICK}px solid ${COLORS.BORDER_COLOR}`,
  fontWeight: LABEL_TYPOGRAPHY.FONT_WEIGHT,
  fontSize: LABEL_TYPOGRAPHY.FONT_SIZE,
  color: isSelected ? '#3b82f6' : COLORS.INACTIVE_CELL_TEXT,
  zIndex: Z_INDEX.ROW_LABEL,
  backdropFilter: `blur(${SPACING.BACKDROP_BLUR})`,
  transition: 'color 0.2s ease',
}));

const Track = styled(Box)({
  display: 'flex',
  height: '100%',
  willChange: 'transform',
});

/**
 * Timeline Component
 * 
 * A smooth-scrolling timeline with zoom levels:
 * - Micro: seconds, minutes, hours
 * - Meso: dates, weeks, months
 * - Macro: years, decades, centuries
 * - All: All 9 rows visible
 * - Dynamic height based on visible rows
 * - Hardware-accelerated animations
 * - Center marker indicator
 * 
 * @example
 * ```tsx
 * <Timeline zoomLevel="MESO" onTopRowScrollChange={(scrollLeft, rowId, cellWidth) => {...}} />
 * ```
 */
export const Timeline: React.FC<TimelineProps> = ({ 
  zoomLevel: initialZoomLevel = 'MICRO',
  height: customHeight,
  onTopRowScrollChange
}) => {
  // State for zoom level and custom row selection
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>(initialZoomLevel);
  const [customVisibleRows, setCustomVisibleRows] = useState<readonly TimelineRow[] | null>(null);
  const [clickedRow, setClickedRow] = useState<TimelineRow | null>(null);
  const [isAnimating, setIsAnimating] = useState(true);
  
  // Toggle animation play/pause
  const handleToggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev);
  }, []);
  
  // Handle row click - show clicked row and only the one directly below it
  // Respects current zoom level boundaries (stays within MICRO/MESO/MACRO)
  // Clicking the same row again toggles back to previous state
  const handleRowClick = useCallback((selectedRow: TimelineRow) => {
    // If clicking the same row again, restore previous state
    if (clickedRow === selectedRow && customVisibleRows !== null) {
      setCustomVisibleRows(null);
      setClickedRow(null);
      return;
    }
    
    // Otherwise, show clicked row and the one below it (within current zoom level)
    const visibleRowsFromClick = getVisibleRowsFromClick(selectedRow, zoomLevel);
    setCustomVisibleRows(visibleRowsFromClick);
    setClickedRow(selectedRow);
  }, [clickedRow, customVisibleRows, zoomLevel]);
  
  // Handle zoom level change from header
  const handleZoomChange = useCallback((newZoomLevel: ZoomLevel) => {
    setZoomLevel(newZoomLevel);
    setCustomVisibleRows(null); // Clear custom selection when using zoom levels
    setClickedRow(null); // Clear clicked row state
  }, []);
  
  // Calculate height based on visible rows count
  const calculatedHeight = useMemo(() => {
    if (customHeight) return customHeight;
    
    const visibleCount = customVisibleRows 
      ? customVisibleRows.length 
      : ZOOM_LEVELS[zoomLevel].visibleCount;
    
    // Add +10px if there's a selected row
    const selectedRowHeight = clickedRow ? 10 : 0;
    
    return ROW_HEIGHT + (visibleCount * ROW_HEIGHT) + selectedRowHeight; // Header + rows + selection height
  }, [customHeight, customVisibleRows, zoomLevel, clickedRow]);
  
  // Determine which rows are visible
  const visibleRows = useMemo(() => {
    const rows = customVisibleRows ?? ZOOM_LEVELS[zoomLevel].rows;
    return new Set(rows);
  }, [zoomLevel, customVisibleRows]);
  // Refs for DOM elements
  const scrollRefSeconds = useRef<HTMLDivElement>(null);
  const scrollRefMinutes = useRef<HTMLDivElement>(null);
  const scrollRefHours = useRef<HTMLDivElement>(null);
  const scrollRefDates = useRef<HTMLDivElement>(null);
  const scrollRefWeeks = useRef<HTMLDivElement>(null);
  const scrollRefMonths = useRef<HTMLDivElement>(null);
  const scrollRefYears = useRef<HTMLDivElement>(null);
  const scrollRefDecades = useRef<HTMLDivElement>(null);
  const scrollRefCenturies = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Custom hooks
  const containerWidth = useContainerSize(containerRef);
  
  // Independent animation for seconds row
  const { currentSecond } = useTimelineAnimation({ 
    scrollRef: scrollRefSeconds, 
    containerWidth,
    cellWidth: CELL_WIDTH,
    isAnimating 
  });
  
  // Independent animation for minutes row
  const { currentMinute } = useMinuteAnimation({
    scrollRef: scrollRefMinutes,
    containerWidth,
    isAnimating,
  });
  
  // Independent animation for hours row
  const { currentHour } = useHourAnimation({
    scrollRef: scrollRefHours,
    containerWidth,
    isAnimating,
  });
  
  // Independent animation for dates row
  const { currentDate } = useDateAnimation({
    scrollRef: scrollRefDates,
    containerWidth,
    isAnimating,
  });
  
  // Independent animation for weeks row
  const { currentWeek } = useWeekAnimation({
    scrollRef: scrollRefWeeks,
    containerWidth,
    isAnimating,
  });
  
  // Independent animation for months row
  const { currentMonth } = useMonthAnimation({
    scrollRef: scrollRefMonths,
    containerWidth,
    isAnimating,
  });
  
  // Independent animation for years row
  const { currentYear } = useYearAnimation({
    scrollRef: scrollRefYears,
    containerWidth,
    isAnimating,
  });
  
  // Independent animation for decades row
  const { currentDecade } = useDecadeAnimation({
    scrollRef: scrollRefDecades,
    containerWidth,
    isAnimating,
  });
  
  // Independent animation for centuries row
  const { currentCentury } = useCenturyAnimation({
    scrollRef: scrollRefCenturies,
    containerWidth,
    isAnimating,
  });
  
  const secondsData = useSecondsData();
  const minutesData = useMinutesData();
  const hoursData = useHoursData();
  const datesData = useDatesData();
  const weeksData = useWeeksData();
  const monthsData = useMonthsData();
  const yearsData = useYearsData();
  const decadesData = useDecadesData();
  const centuriesData = useCenturiesData();

  // Map timeline row names to refs and their cell widths
  const rowRefMap = useMemo(() => ({
    'seconds': scrollRefSeconds,
    'minutes': scrollRefMinutes,
    'hours': scrollRefHours,
    'dates': scrollRefDates,
    'weeks': scrollRefWeeks,
    'months': scrollRefMonths,
    'years': scrollRefYears,
    'decades': scrollRefDecades,
    'centuries': scrollRefCenturies,
  }), []);

  // Map timeline row names to their actual cell widths
  const rowCellWidthMap = useMemo(() => ({
    'seconds': CELL_WIDTH,
    'minutes': MINUTE_CELL_WIDTH,
    'hours': HOUR_CELL_WIDTH,
    'dates': DATE_CELL_WIDTH,
    'weeks': WEEK_CELL_WIDTH,
    'months': MONTH_CELL_WIDTH,
    'years': YEAR_CELL_WIDTH,
    'decades': DECADE_CELL_WIDTH,
    'centuries': CENTURY_CELL_WIDTH,
  }), []);

  // Emit scroll position of the topmost visible row to parent (for grid sync)
  useEffect(() => {
    if (!onTopRowScrollChange) return;
    
    // Get the topmost visible row
    const visibleRowsArray = Array.from(visibleRows);
    if (visibleRowsArray.length === 0) return;
    
    const topRowId = visibleRowsArray[0];
    const topRowRef = rowRefMap[topRowId as keyof typeof rowRefMap];
    const topRowCellWidth = rowCellWidthMap[topRowId as keyof typeof rowCellWidthMap];
    
    if (!topRowRef?.current) return;

    // Use MutationObserver to watch for transform changes on the Track element
    const observer = new MutationObserver(() => {
      const trackElement = topRowRef.current;
      if (!trackElement) return;
      
      const transform = trackElement.style.transform;
      const match = transform.match(/translate3d\((-?[\d.]+)px/);
      
      if (match) {
        const translateX = Math.abs(parseFloat(match[1]));
        onTopRowScrollChange(translateX, topRowId, topRowCellWidth);
      }
    });

    observer.observe(topRowRef.current, {
      attributes: true,
      attributeFilter: ['style'],
    });

    // Emit initial position
    const transform = topRowRef.current.style.transform;
    const match = transform.match(/translate3d\((-?[\d.]+)px/);
    if (match) {
      const translateX = Math.abs(parseFloat(match[1]));
      onTopRowScrollChange(translateX, topRowId, topRowCellWidth);
    }

    return () => {
      observer.disconnect();
    };
  }, [visibleRows, onTopRowScrollChange, rowRefMap, rowCellWidthMap]);

  return (
    <TimelineContainer ref={containerRef} height={calculatedHeight}>
      <CenterMarker selectedRowsCount={clickedRow ? 1 : 0} />
      <TimelineHeader 
        zoomLevel={zoomLevel} 
        onZoomChange={handleZoomChange}
        isAnimating={isAnimating}
        onToggleAnimation={handleToggleAnimation}
      />
      
      {/* Seconds Row */}
      {visibleRows.has('seconds') && (
        <RowContainer isSelected={clickedRow === 'seconds'}>
          <RowLabel isSelected={clickedRow === 'seconds'}>Seconds</RowLabel>
          <Track ref={scrollRefSeconds}>
            {secondsData.map((sec, index) => (
              <TimeCell 
                key={index} 
                second={sec} 
                isActive={sec === currentSecond}
                onClick={() => handleRowClick('seconds')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Minutes Row */}
      {visibleRows.has('minutes') && (
        <RowContainer isSelected={clickedRow === 'minutes'}>
          <RowLabel isSelected={clickedRow === 'minutes'}>Minutes</RowLabel>
          <Track ref={scrollRefMinutes}>
            {minutesData.map((min, index) => (
              <MinuteCell 
                key={index} 
                minute={min} 
                isActive={min === currentMinute}
                onClick={() => handleRowClick('minutes')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Hours Row */}
      {visibleRows.has('hours') && (
        <RowContainer isSelected={clickedRow === 'hours'}>
          <RowLabel isSelected={clickedRow === 'hours'}>Hours</RowLabel>
          <Track ref={scrollRefHours}>
            {hoursData.map((hour, index) => (
              <HourCell 
                key={index} 
                hour={hour} 
                isActive={hour === currentHour}
                onClick={() => handleRowClick('hours')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Dates Row */}
      {visibleRows.has('dates') && (
        <RowContainer isSelected={clickedRow === 'dates'}>
          <RowLabel isSelected={clickedRow === 'dates'}>Dates</RowLabel>
          <Track ref={scrollRefDates}>
            {datesData.map((date, index) => (
              <DateCell 
                key={index} 
                date={date} 
                isActive={date === currentDate}
                onClick={() => handleRowClick('dates')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Weeks Row */}
      {visibleRows.has('weeks') && (
        <RowContainer isSelected={clickedRow === 'weeks'}>
          <RowLabel isSelected={clickedRow === 'weeks'}>Weeks</RowLabel>
          <Track ref={scrollRefWeeks}>
            {weeksData.map((week, index) => (
              <WeekCell 
                key={index} 
                week={week} 
                isActive={week === currentWeek}
                onClick={() => handleRowClick('weeks')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Months Row */}
      {visibleRows.has('months') && (
        <RowContainer isSelected={clickedRow === 'months'}>
          <RowLabel isSelected={clickedRow === 'months'}>Months</RowLabel>
          <Track ref={scrollRefMonths}>
            {monthsData.map((month, index) => (
              <MonthCell 
                key={index} 
                month={month} 
                isActive={month === currentMonth}
                onClick={() => handleRowClick('months')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Years Row */}
      {visibleRows.has('years') && (
        <RowContainer isSelected={clickedRow === 'years'}>
          <RowLabel isSelected={clickedRow === 'years'}>Years</RowLabel>
          <Track ref={scrollRefYears}>
            {yearsData.map((year, index) => (
              <YearCell 
                key={index} 
                year={year} 
                isActive={year === currentYear}
                onClick={() => handleRowClick('years')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Decades Row */}
      {visibleRows.has('decades') && (
        <RowContainer isSelected={clickedRow === 'decades'}>
          <RowLabel isSelected={clickedRow === 'decades'}>Decades</RowLabel>
          <Track ref={scrollRefDecades}>
            {decadesData.map((decade, index) => (
              <DecadeCell 
                key={index} 
                decade={decade} 
                isActive={decade === currentDecade}
                onClick={() => handleRowClick('decades')}
              />
            ))}
          </Track>
        </RowContainer>
      )}

      {/* Centuries Row */}
      {visibleRows.has('centuries') && (
        <RowContainer isSelected={clickedRow === 'centuries'}>
          <RowLabel isSelected={clickedRow === 'centuries'}>Centuries</RowLabel>
          <Track ref={scrollRefCenturies}>
            {centuriesData.map((century, index) => (
              <CenturyCell 
                key={index} 
                century={century} 
                isActive={century === currentCentury}
                onClick={() => handleRowClick('centuries')}
              />
            ))}
          </Track>
        </RowContainer>
      )}
    </TimelineContainer>
  );
};

Timeline.displayName = 'Timeline';

/**
 * Timeline with Context Provider
 * This is the default export that includes the TimelineProvider
 * 
 * @example
 * ```tsx
 * import Timeline from './components/timeline';
 * <Timeline height={400} />
 * ```
 */
export const TimelineWithProvider = withTimeline(Timeline);

// Export both versions for flexibility
export { Timeline as TimelineBase };
export default TimelineWithProvider;
