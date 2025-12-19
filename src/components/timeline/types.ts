/**
 * Timeline component types
 */

export interface TimelineProps {
  /**
   * Height of the timeline component in pixels
   * If not provided, height is calculated based on zoomLevel
   * @default calculated from zoomLevel
   */
  height?: number;
  
  /**
   * Zoom level determining which rows are visible
   * - MICRO: seconds, minutes, hours (3 rows)
   * - MESO: dates, weeks, months (3 rows)
   * - MACRO: years, decades, centuries (3 rows)
   * - ALL: all 9 rows visible
   * @default 'ALL'
   */
  
  /**
   * Callback fired when the top visible row scrolls
   * Used to synchronize grid scroll position with timeline
   * @param scrollLeft - Horizontal scroll position in pixels
   * @param topRowId - ID of the top visible/active timeline row
   * @param cellWidth - Current cell width of the timeline
   */
  onTopRowScrollChange?: (scrollLeft: number, topRowId: string, cellWidth: number) => void;
  zoomLevel?: 'MICRO' | 'MESO' | 'MACRO' | 'ALL';
}

export interface TimelineContextValue {
  /**
   * Current second (0-59)
   */
  currentSecond: number;
  
  /**
   * Container width in pixels
   */
  containerWidth: number;
  
  /**
   * Whether the timeline is animating
   */
  isAnimating: boolean;
}

/**
 * Configuration for TimelineProvider
 */
export interface TimelineConfig {
  // Dimensions
  cellWidth?: number;
  rowHeight?: number;
  rowLabelWidth?: number;
  
  // Cell widths
  minuteCellWidth?: number;
  hourCellWidth?: number;
  dateCellWidth?: number;
  weekCellWidth?: number;
  monthCellWidth?: number;
  yearCellWidth?: number;
  decadeCellWidth?: number;
  centuryCellWidth?: number;
  
  // Colors
  colors?: {
    ACTIVE_CELL_BG?: string;
    INACTIVE_CELL_BG?: string;
    ACTIVE_CELL_TEXT?: string;
    INACTIVE_CELL_TEXT?: string;
    MARKER_COLOR?: string;
    BORDER_COLOR?: string;
    BACKGROUND_GRADIENT?: string;
  };
  
  // Animation
  animation?: {
    TRANSITION_DURATION?: string;
    TRANSITION_EASING?: string;
  };
  
  // Typography
  cellTypography?: {
    FONT_SIZE?: string;
    FONT_WEIGHT?: number;
    FONT_FAMILY?: string;
    LINE_HEIGHT?: number;
  };
  
  headerTypography?: {
    FONT_SIZE?: string;
    FONT_WEIGHT?: number;
    LETTER_SPACING?: string;
  };
  
  labelTypography?: {
    FONT_SIZE?: string;
    FONT_WEIGHT?: number;
  };
  
  // Spacing
  spacing?: {
    BORDER_WIDTH?: number;
    BORDER_WIDTH_THICK?: number;
    BORDER_RADIUS?: string;
    MARKER_WIDTH?: number;
    MARKER_ARROW_SIZE?: number;
    MARKER_ARROW_HEIGHT?: number;
    MARKER_SHADOW_BLUR?: number;
    BACKDROP_BLUR?: string;
    MARKER_SHADOW_OPACITY?: number;
  };
  
  // Z-index
  zIndex?: {
    ROW_LABEL?: number;
    CENTER_MARKER?: number;
    MARKER_ARROWS?: number;
    HEADER?: number;
  };
  
  // Month names
  monthNames?: readonly string[];
}

/**
 * Extended context value with configuration
 */
export interface TimelineConfigContext extends TimelineConfig {
  // Utility functions
  isLeapYear: (year: number) => boolean;
  getDaysInMonth: (year: number, month: number) => number;
  getWeekNumber: (date: Date) => number;
  getWeeksInYear: (year: number) => number;
  getOrdinalSuffix: (n: number) => string;
}

export interface TimeCellProps {
  /**
   * Second value (0-59)
   */
  second: number;
  
  /**
   * Whether this cell is the current active second
   */
  isActive: boolean;
  
  /**
   * Click handler for the cell
   */
  onClick?: () => void;
}

export interface ScrollTrackRef {
  current: HTMLDivElement | null;
}

export interface ContainerRef {
  current: HTMLDivElement | null;
}
