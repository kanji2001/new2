/**
 * Timeline Component - Barrel Export
 * 
 * Main export for the timeline module following React best practices:
 * - Separated constants, types, hooks, and components
 * - Context API for state management (enhanced with configuration)
 * - Custom hooks for reusable logic
 * - Memoized sub-components for performance
 * - HOC pattern with withTimeline
 */

// Main Timeline component (with context provider by default)
export { default, TimelineWithProvider, TimelineBase as Timeline } from './Timeline';

// Context exports
export {
  TimelineProvider,
  useTimeline,
  useTimelineState,
  useTimelineConfig,
  useTimelineContext,
  withTimeline,
} from './context';

export type { TimelineProviderProps } from './context';

// Type exports
export type { 
  TimelineProps, 
  TimelineContextValue, 
  TimeCellProps,
  TimelineConfig,
  TimelineConfigContext,
} from './types';

// Hook exports for advanced usage
export { 
  useContainerSize, 
  useTimelineAnimation, 
  useMinuteAnimation,
  useHourAnimation,
  useDateAnimation,
  useWeekAnimation,
  useMonthAnimation,
  useYearAnimation,
  useDecadeAnimation,
  useCenturyAnimation,
  useSecondsData,
  useMinutesData,
  useHoursData,
  useDatesData,
  useWeeksData,
  useMonthsData,
  useYearsData,
  useDecadesData,
  useCenturiesData,
} from './hooks';

// Constant exports for customization
export { 
  CELL_WIDTH, 
  MINUTE_CELL_WIDTH,
  HOUR_CELL_WIDTH,
  DATE_CELL_WIDTH,
  WEEK_CELL_WIDTH,
  MONTH_CELL_WIDTH,
  YEAR_CELL_WIDTH,
  DECADE_CELL_WIDTH,
  CENTURY_CELL_WIDTH,
  ROW_HEIGHT,
  ROW_LABEL_WIDTH,
  SECOND_SETS, 
  MONTH_SETS,
  YEAR_SETS,
  DECADE_SETS,
  CENTURY_SETS,
  COLORS, 
  ANIMATION,
  CELL_TYPOGRAPHY,
  HEADER_TYPOGRAPHY,
  LABEL_TYPOGRAPHY,
  SPACING,
  Z_INDEX,
  MONTH_NAMES,
  DEFAULT_HEIGHT,
  ZOOM_LEVELS,
  getTimelineHeight,
  isLeapYear,
  getDaysInMonth,
  getWeekNumber,
  getWeeksInYear,
  getOrdinalSuffix,
  type ZoomLevel,
} from './constants';
