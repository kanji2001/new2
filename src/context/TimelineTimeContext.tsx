/**
 * TimelineTimeContext - Absolute Time Authority
 * 
 * This is the SINGLE SOURCE OF TRUTH for time-to-pixel conversion.
 * 
 * 🚨 CORE PRINCIPLE: Time is the source of truth. Pixels are a derived projection.
 * 
 * All Gantt bar positioning MUST use timeToPx() and durationToPx().
 * No component may calculate horizontal position using cell index, column count, or grid math.
 */

import { createContext, useContext, useState, useMemo, useCallback, ReactNode, useRef } from 'react';

export type TimeUnit = 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year' | 'decade' | 'century';

interface TimelineTimeContextValue {
  // Time viewport bounds (in milliseconds since epoch)
  visibleStartTime: number; // Time at viewport left edge (X = 0)
  visibleEndTime: number;   // Time at viewport right edge
  
  // Scale: pixels per millisecond
  pxPerMs: number;
  
  // Current time unit (for scale calculation)
  scale: TimeUnit;
  
  // Container dimensions
  containerWidth: number;
  
  // Center marker time (computed from visibleStartTime)
  centerTimeMs: number;
  
  // Time-to-pixel conversion functions
  timeToPx: (timeMs: number) => number;
  durationToPx: (durationMs: number) => number;
  pxToTime: (px: number) => number;
  
  // Setters (only for internal use by GanttPage sync)
  setVisibleStartTime: (time: number) => void;
  setScale: (unit: TimeUnit) => void;
  setContainerWidth: (width: number) => void;
  setPxPerMs: (pxPerMs: number) => void; // Direct setter for pxPerMs (uses actual cellWidth from timeline)
}

const TimelineTimeContext = createContext<TimelineTimeContextValue | undefined>(undefined);

interface TimelineTimeProviderProps {
  children: ReactNode;
  initialCenterTime?: number; // Initial center time in milliseconds
}

/**
 * Get milliseconds per time unit
 */
function getMsPerUnit(unit: TimeUnit): number {
  switch (unit) {
    case 'second': return 1000;
    case 'minute': return 60 * 1000;
    case 'hour': return 60 * 60 * 1000;
    case 'day': return 24 * 60 * 60 * 1000;
    case 'week': return 7 * 24 * 60 * 60 * 1000;
    case 'month': return 30 * 24 * 60 * 60 * 1000; // Average
    case 'year': return 365 * 24 * 60 * 60 * 1000;
    case 'decade': return 10 * 365 * 24 * 60 * 60 * 1000;
    case 'century': return 100 * 365 * 24 * 60 * 60 * 1000;
    default: return 1000;
  }
}

/**
 * Calculate pixels per millisecond based on time unit and cell width
 */
function calculatePxPerMs(unit: TimeUnit, cellWidth: number): number {
  const msPerUnit = getMsPerUnit(unit);
  return cellWidth / msPerUnit;
}

/**
 * TimelineTimeProvider
 * 
 * Manages the time viewport and provides time-to-pixel conversion functions.
 * This is the ONLY place where time-to-pixel math happens.
 */
export function TimelineTimeProvider({ 
  children, 
  initialCenterTime = Date.now() 
}: TimelineTimeProviderProps) {
  // Container width (will be updated from timeline container)
  const [containerWidth, setContainerWidth] = useState(1000);
  
  // Current scale (time unit)
  const [scale, setScaleState] = useState<TimeUnit>('day');
  
  // pxPerMs state (can be set directly from timeline's actual cellWidth)
  const [pxPerMsState, setPxPerMsState] = useState<number | null>(null);
  
  // Visible start time (time at left edge of viewport)
  // Initialized so center marker shows initialCenterTime
  const [visibleStartTime, setVisibleStartTime] = useState(() => {
    // Calculate initial pxPerMs based on default scale
    const initialPxPerMs = calculatePxPerMs('day', 117.1875); // DATE_CELL_WIDTH default
    // Center is at containerWidth / 2, so:
    // centerTimeMs = visibleStartTime + (containerWidth / 2) / pxPerMs
    // visibleStartTime = centerTimeMs - (containerWidth / 2) / pxPerMs
    return initialCenterTime - (containerWidth / 2) / initialPxPerMs;
  });
  
  // Setter for scale (updates pxPerMs calculation)
  const setScale = useCallback((unit: TimeUnit) => {
    setScaleState(unit);
    // Reset pxPerMsState so it recalculates from scale
    setPxPerMsState(null);
  }, []);
  
  // Direct setter for pxPerMs (when we have actual cellWidth from timeline)
  const setPxPerMs = useCallback((pxPerMs: number) => {
    setPxPerMsState(pxPerMs);
  }, []);

  // Calculate pxPerMs based on current scale and cell width
  // If pxPerMsState is set (from timeline's actual cellWidth), use that
  // Otherwise, calculate from scale using default cell widths
  const pxPerMs = useMemo(() => {
    // If pxPerMs was set directly (from timeline's actual cellWidth), use it
    if (pxPerMsState !== null) {
      return pxPerMsState;
    }
    
    // Otherwise, calculate from scale using default cell widths
    const cellWidthMap: Record<TimeUnit, number> = {
      'second': 60,           // CELL_WIDTH
      'minute': 75,           // MINUTE_CELL_WIDTH
      'hour': 93.75,          // HOUR_CELL_WIDTH
      'day': 117.1875,        // DATE_CELL_WIDTH
      'week': 146.484375,     // WEEK_CELL_WIDTH
      'month': 183.10546875,  // MONTH_CELL_WIDTH
      'year': 228.88183594,   // YEAR_CELL_WIDTH
      'decade': 286.10229492, // DECADE_CELL_WIDTH
      'century': 357.62786865, // CENTURY_CELL_WIDTH
    };
    
    const cellWidth = cellWidthMap[scale] || 117.1875;
    return calculatePxPerMs(scale, cellWidth);
  }, [scale, pxPerMsState]);

  // Calculate visible end time
  const visibleEndTime = useMemo(() => {
    return visibleStartTime + (containerWidth / pxPerMs);
  }, [visibleStartTime, containerWidth, pxPerMs]);

  // Calculate center time (invariant: always true)
  const centerTimeMs = useMemo(() => {
    return visibleStartTime + (containerWidth / 2) / pxPerMs;
  }, [visibleStartTime, containerWidth, pxPerMs]);

  /**
   * Convert time (milliseconds) to pixel position relative to viewport left edge
   * 
   * @param timeMs - Time in milliseconds since epoch
   * @returns Pixel position relative to viewport left edge
   */
  const timeToPx = useCallback((timeMs: number): number => {
    const deltaTimeMs = timeMs - visibleStartTime;
    return deltaTimeMs * pxPerMs;
  }, [visibleStartTime, pxPerMs]);

  /**
   * Convert duration (milliseconds) to pixel width
   * 
   * @param durationMs - Duration in milliseconds
   * @returns Pixel width
   */
  const durationToPx = useCallback((durationMs: number): number => {
    return durationMs * pxPerMs;
  }, [pxPerMs]);

  /**
   * Convert pixel position to time
   * 
   * @param px - Pixel position relative to viewport left edge
   * @returns Time in milliseconds since epoch
   */
  const pxToTime = useCallback((px: number): number => {
    return visibleStartTime + (px / pxPerMs);
  }, [visibleStartTime, pxPerMs]);

  const value: TimelineTimeContextValue = useMemo(() => ({
    visibleStartTime,
    visibleEndTime,
    pxPerMs,
    scale,
    containerWidth,
    centerTimeMs,
    timeToPx,
    durationToPx,
    pxToTime,
    setVisibleStartTime,
    setScale,
    setContainerWidth,
    setPxPerMs,
  }), [
    visibleStartTime,
    visibleEndTime,
    pxPerMs,
    scale,
    containerWidth,
    centerTimeMs,
    timeToPx,
    durationToPx,
    pxToTime,
  ]);

  return (
    <TimelineTimeContext.Provider value={value}>
      {children}
    </TimelineTimeContext.Provider>
  );
}

/**
 * Hook to access TimelineTimeContext
 * @throws Error if used outside TimelineTimeProvider
 */
export function useTimelineTime() {
  const context = useContext(TimelineTimeContext);
  if (!context) {
    throw new Error('useTimelineTime must be used within TimelineTimeProvider');
  }
  return context;
}
