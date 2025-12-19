import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import type { TimelineContextValue, TimelineConfig, TimelineConfigContext } from '../types';
import * as constants from '../constants';

// State context for runtime values
const TimelineStateContext = createContext<TimelineContextValue | undefined>(undefined);

// Config context for configuration and constants
const TimelineConfigContextInstance = createContext<TimelineConfigContext | undefined>(undefined);

export interface TimelineProviderProps {
  children: ReactNode;
  config?: TimelineConfig;
}

/**
 * Timeline Context Provider
 * Manages shared state and configuration across timeline components
 * Provides both runtime state and configuration constants
 */
export const TimelineProvider: React.FC<TimelineProviderProps> = ({ 
  children,
  config = {}
}) => {
  const [currentSecond] = useState(0);
  const [containerWidth] = useState(1000);
  const [isAnimating] = useState(false);

  // Runtime state value
  const stateValue: TimelineContextValue = useMemo(() => ({
    currentSecond,
    containerWidth,
    isAnimating,
  }), [currentSecond, containerWidth, isAnimating]);

  // Configuration value with defaults
  const configValue: TimelineConfigContext = useMemo(() => ({
    // Dimensions
    cellWidth: config.cellWidth ?? constants.CELL_WIDTH,
    rowHeight: config.rowHeight ?? constants.ROW_HEIGHT,
    rowLabelWidth: config.rowLabelWidth ?? constants.ROW_LABEL_WIDTH,
    
    // Cell widths
    minuteCellWidth: config.minuteCellWidth ?? constants.MINUTE_CELL_WIDTH,
    hourCellWidth: config.hourCellWidth ?? constants.HOUR_CELL_WIDTH,
    dateCellWidth: config.dateCellWidth ?? constants.DATE_CELL_WIDTH,
    weekCellWidth: config.weekCellWidth ?? constants.WEEK_CELL_WIDTH,
    monthCellWidth: config.monthCellWidth ?? constants.MONTH_CELL_WIDTH,
    yearCellWidth: config.yearCellWidth ?? constants.YEAR_CELL_WIDTH,
    decadeCellWidth: config.decadeCellWidth ?? constants.DECADE_CELL_WIDTH,
    centuryCellWidth: config.centuryCellWidth ?? constants.CENTURY_CELL_WIDTH,
    
    // Colors (merge with defaults)
    colors: {
      ...constants.COLORS,
      ...config.colors,
    },
    
    // Animation (merge with defaults)
    animation: {
      ...constants.ANIMATION,
      ...config.animation,
    },
    
    // Typography (merge with defaults)
    cellTypography: {
      ...constants.CELL_TYPOGRAPHY,
      ...config.cellTypography,
    },
    headerTypography: {
      ...constants.HEADER_TYPOGRAPHY,
      ...config.headerTypography,
    },
    labelTypography: {
      ...constants.LABEL_TYPOGRAPHY,
      ...config.labelTypography,
    },
    
    // Spacing (merge with defaults)
    spacing: {
      ...constants.SPACING,
      ...config.spacing,
    },
    
    // Z-index (merge with defaults)
    zIndex: {
      ...constants.Z_INDEX,
      ...config.zIndex,
    },
    
    // Month names
    monthNames: config.monthNames ?? constants.MONTH_NAMES,
    
    // Utility functions
    isLeapYear: constants.isLeapYear,
    getDaysInMonth: constants.getDaysInMonth,
    getWeekNumber: constants.getWeekNumber,
    getWeeksInYear: constants.getWeeksInYear,
    getOrdinalSuffix: constants.getOrdinalSuffix,
  }), [config]);

  return (
    <TimelineStateContext.Provider value={stateValue}>
      <TimelineConfigContextInstance.Provider value={configValue}>
        {children}
      </TimelineConfigContextInstance.Provider>
    </TimelineStateContext.Provider>
  );
};

/**
 * Hook to access timeline runtime state
 * @throws Error if used outside TimelineProvider
 * 
 * @example
 * ```tsx
 * const { currentSecond, containerWidth } = useTimelineState();
 * ```
 */
export const useTimelineState = (): TimelineContextValue => {
  const context = useContext(TimelineStateContext);
  
  if (!context) {
    throw new Error('useTimelineState must be used within TimelineProvider');
  }
  
  return context;
};

/**
 * Hook to access timeline configuration and constants
 * @throws Error if used outside TimelineProvider
 * 
 * @example
 * ```tsx
 * const { colors, cellWidth, spacing } = useTimelineConfig();
 * ```
 */
export const useTimelineConfig = (): TimelineConfigContext => {
  const context = useContext(TimelineConfigContextInstance);
  
  if (!context) {
    throw new Error('useTimelineConfig must be used within TimelineProvider');
  }
  
  return context;
};

/**
 * Combined hook to access both state and config
 * @throws Error if used outside TimelineProvider
 * 
 * @example
 * ```tsx
 * const { state, config } = useTimeline();
 * const currentSecond = state.currentSecond;
 * const cellWidth = config.cellWidth;
 * ```
 */
export const useTimeline = () => {
  return {
    state: useTimelineState(),
    config: useTimelineConfig(),
  };
};

/**
 * Legacy hook name for backward compatibility
 * @deprecated Use useTimelineState instead
 */
export const useTimelineContext = useTimelineState;

/**
 * Higher-Order Component to wrap components with TimelineProvider
 * 
 * @example
 * ```tsx
 * const EnhancedTimeline = withTimeline(Timeline);
 * <EnhancedTimeline config={{ cellWidth: 80 }} />
 * ```
 */
export const withTimeline = <P extends object>(
  Component: React.ComponentType<P>
): React.FC<P & { timelineConfig?: TimelineConfig }> => {
  const WrappedComponent: React.FC<P & { timelineConfig?: TimelineConfig }> = ({ 
    timelineConfig, 
    ...props 
  }) => (
    <TimelineProvider config={timelineConfig}>
      <Component {...(props as P)} />
    </TimelineProvider>
  );
  
  WrappedComponent.displayName = `withTimeline(${Component.displayName || Component.name || 'Component'})`;
  
  return WrappedComponent;
};
