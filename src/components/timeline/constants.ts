/**
 * Timeline component constants
 */

export const CELL_WIDTH = 60; // Width of each second cell in pixels
export const Multipler = 1.25; // Multiplier for larger time units
export const MINUTE_CELL_WIDTH = CELL_WIDTH * Multipler; // Width of each minute cell (75px)
export const HOUR_CELL_WIDTH = MINUTE_CELL_WIDTH * Multipler; // Width of each hour cell (93.75px)
export const DATE_CELL_WIDTH = HOUR_CELL_WIDTH * Multipler; // Width of each date cell (117.1875px)
export const WEEK_CELL_WIDTH = DATE_CELL_WIDTH * Multipler; // Width of each week cell (146.484375px)
export const MONTH_CELL_WIDTH = WEEK_CELL_WIDTH * Multipler; // Width of each month cell (183.10546875px)
export const YEAR_CELL_WIDTH = MONTH_CELL_WIDTH * Multipler; // Width of each year cell (228.88183594px)
export const DECADE_CELL_WIDTH = YEAR_CELL_WIDTH * Multipler; // Width of each decade cell (286.10229492px)
export const CENTURY_CELL_WIDTH = DECADE_CELL_WIDTH * Multipler; // Width of each century cell (357.62786865px)
export const SECOND_SETS = 9; // Multiple sets for infinite scrolling effect
export const MONTH_SETS = 15; // More sets for month scrolling due to wider cells
export const YEAR_SETS = 20; // Sets for year scrolling
export const DECADE_SETS = 25; // Sets for decade scrolling
export const CENTURY_SETS = 30; // Sets for century scrolling
export const SECONDS_PER_SET = 60; // Seconds in a minute
export const MINUTES_PER_SET = 60; // Minutes in an hour
export const HOURS_PER_SET = 24; // Hours in a day
export const TOTAL_CELLS = SECOND_SETS * SECONDS_PER_SET; // Total cells to render
export const TOTAL_MINUTE_CELLS = SECOND_SETS * MINUTES_PER_SET; // Total minute cells
export const TOTAL_HOUR_CELLS = SECOND_SETS * HOURS_PER_SET; // Total hour cells

/**
 * Calendar utilities for date calculations
 */
export const isLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};

export const getDaysInMonth = (year: number, month: number): number => {
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month === 1 && isLeapYear(year)) {
    return 29; // February in leap year
  }
  return daysInMonth[month];
};

export const getTotalDateCells = (year: number, month: number): number => {
  return SECOND_SETS * getDaysInMonth(year, month);
};

/**
 * Get ISO week number of the year (1-52 or 1-53)
 * ISO 8601 week date system: Week 1 is the first week with a Thursday
 */
export const getWeekNumber = (date: Date): number => {
  const target = new Date(date.valueOf());
  const dayNr = (date.getDay() + 6) % 7; // Monday = 0, Sunday = 6
  target.setDate(target.getDate() - dayNr + 3); // Nearest Thursday
  const jan4 = new Date(target.getFullYear(), 0, 4);
  const dayDiff = (target.getTime() - jan4.getTime()) / 86400000;
  return 1 + Math.ceil(dayDiff / 7);
};

/**
 * Get total weeks in a year (52 or 53)
 */
export const getWeeksInYear = (year: number): number => {
  const dec31 = new Date(year, 11, 31);
  const week = getWeekNumber(dec31);
  return week === 1 ? 52 : week;
};

export const getTotalWeekCells = (year: number): number => {
  return SECOND_SETS * getWeeksInYear(year);
};
/**
 * Color constants for timeline
 */
export const COLORS = {
  ACTIVE_CELL_BG: '#10b981', // Green for active second
  INACTIVE_CELL_BG: '#ffffff', // White for4; // Default timeline height (4 rows: sec, min, hr, date
  ACTIVE_CELL_TEXT: '#ffffff', // White text on active
  INACTIVE_CELL_TEXT: '#1e293b', // Dark text on inactive
  MARKER_COLOR: '#ef4444', // Red center marker
  BORDER_COLOR: '#000000', // Black cell borders
  BACKGROUND_GRADIENT: 'linear-gradient(to bottom, #f8fafc 0%, #e2e8f0 100%)',
} as const;

/**
 * Animation constants
 */
export const ANIMATION = {
  TRANSITION_DURATION: '0.2s',
  TRANSITION_EASING: 'ease',
} as const;

/**
 * Typography constants for cells
 */
export const CELL_TYPOGRAPHY = {
  FONT_SIZE: '1rem',
  FONT_WEIGHT: 500,
  FONT_FAMILY: 'monospace',
  LINE_HEIGHT: 1,
} as const;

/**
 * Typography constants for header
 */
export const HEADER_TYPOGRAPHY = {
  FONT_SIZE: '1rem',
  FONT_WEIGHT: 700,
  LETTER_SPACING: '0.1em',
} as const;

/**
 * Typography constants for row labels
 */
export const LABEL_TYPOGRAPHY = {
  FONT_SIZE: '0.875rem',
  FONT_WEIGHT: 600,
} as const;

/**
 * Month names for MonthCell component
 */
export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
] as const;

/**
 * Layout and spacing constants
 */
export const SPACING = {
  BORDER_WIDTH: 1,
  BORDER_WIDTH_THICK: 2,
  BORDER_RADIUS: '4px',
  MARKER_WIDTH: 2,
  MARKER_ARROW_SIZE: 6,
  MARKER_ARROW_HEIGHT: 10,
  MARKER_SHADOW_BLUR: 8,
  BACKDROP_BLUR: '4px',
  MARKER_SHADOW_OPACITY: 0.6,
} as const;

/**
 * Z-index layering constants
 */
export const Z_INDEX = {
  ROW_LABEL: 5,
  CENTER_MARKER: 10,
  MARKER_ARROWS: 11,
  HEADER: 20,
} as const;

/**
 * Style constants for row labels
 */
export const ROW_LABEL_STYLE = {
  BACKGROUND_COLOR: 'rgba(248, 250, 252, 0.95)',
} as const;

/**
 * Default dimensions
 */
export const ROW_HEIGHT = 40; // Fixed height for each timeline row in pixels
export const DEFAULT_HEIGHT = ROW_HEIGHT * 10; // Default timeline height (1 header + 9 rows: sec, min, hr, date, week, month, year, decade, century)

/**
 * Ordered array of all timeline rows (from smallest to largest time unit)
 */
export const ROW_ORDER = ['seconds', 'minutes', 'hours', 'dates', 'weeks', 'months', 'years', 'decades', 'centuries'] as const;

export type TimelineRow = typeof ROW_ORDER[number];

/**
 * Zoom level configurations
 * Defines which rows are visible at each zoom level
 */
export const ZOOM_LEVELS = {
  MICRO: {
    label: 'Micro',
    rows: ['seconds', 'minutes', 'hours'] as const,
    visibleCount: 3,
  },
  MESO: {
    label: 'Meso',
    rows: ['dates', 'weeks', 'months'] as const,
    visibleCount: 3,
  },
  MACRO: {
    label: 'Macro',
    rows: ['years', 'decades', 'centuries'] as const,
    visibleCount: 3,
  },
  ALL: {
    label: 'All',
    rows: ROW_ORDER,
    visibleCount: 9,
  },
} as const;

export type ZoomLevel = keyof typeof ZOOM_LEVELS;

/**
 * Get visible rows when a specific row is clicked
 * Shows the clicked row and only the one row directly below it
 * Respects the current zoom level boundaries (stays within MICRO/MESO/MACRO scope)
 * @param clickedRow - The row that was clicked
 * @param zoomLevel - Current zoom level to respect boundaries
 * @returns Array of rows that should be visible (max 2 rows)
 */
export const getVisibleRowsFromClick = (clickedRow: TimelineRow, zoomLevel: ZoomLevel): readonly TimelineRow[] => {
  const allowedRows = ZOOM_LEVELS[zoomLevel].rows as readonly TimelineRow[];
  const clickedIndex = (allowedRows as readonly string[]).indexOf(clickedRow);
  
  if (clickedIndex === -1) return allowedRows; // Fallback to current zoom level rows
  
  // Return clicked row and only the next row within the zoom level (if it exists)
  if (clickedIndex === allowedRows.length - 1) {
    // If it's the last row in current zoom level, return only that row
    return [allowedRows[clickedIndex]];
  }
  
  // Return clicked row and the one directly below it (within zoom level)
  return [allowedRows[clickedIndex], allowedRows[clickedIndex + 1]];
};

/**
 * Calculate timeline height based on zoom level
 * @param zoomLevel - The zoom level to calculate height for
 * @returns Total height in pixels (header + visible rows)
 */
export const getTimelineHeight = (zoomLevel: ZoomLevel = 'ALL'): number => {
  const visibleRows = ZOOM_LEVELS[zoomLevel].visibleCount;
  return ROW_HEIGHT + (visibleRows * ROW_HEIGHT); // Header + rows
};

/**
 * Label width for left-side row labels
 */
export const ROW_LABEL_WIDTH = 200; // px

/**
 * Utility function to convert number to ordinal string (e.g., 21 -> "21st")
 * Used by CenturyCell component
 */
export const getOrdinalSuffix = (n: number): string => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};