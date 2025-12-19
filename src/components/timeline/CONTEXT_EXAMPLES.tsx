/**
 * Timeline Context API Usage Examples
 * 
 * This file demonstrates all the ways to use the Timeline Context API
 */

import React from 'react';
import { 
  Timeline,
  TimelineWithProvider,
  TimelineProvider,
  useTimeline,
  useTimelineConfig,
  useTimelineState,
  withTimeline,
  type TimelineConfig,
} from './index';

// ============================================================================
// Example 1: Basic Usage (Simplest - uses default configuration)
// ============================================================================

export const BasicExample = () => {
  return <TimelineWithProvider height={400} />;
};

// ============================================================================
// Example 2: Custom Configuration
// ============================================================================

export const CustomConfigExample = () => {
  const customConfig: TimelineConfig = {
    cellWidth: 80,
    rowHeight: 50,
    colors: {
      ACTIVE_CELL_BG: '#10b981', // Green
      MARKER_COLOR: '#ef4444',   // Red
    },
    cellTypography: {
      FONT_SIZE: '1.5rem',
      FONT_WEIGHT: 600,
    },
  };

  return <TimelineWithProvider height={450} timelineConfig={customConfig} />;
};

// ============================================================================
// Example 3: Using Context in Custom Components
// ============================================================================

const CustomTimelineHeader: React.FC = () => {
  const { config } = useTimeline();
  
  return (
    <div style={{ 
      padding: '10px', 
      background: config.colors?.INACTIVE_CELL_BG,
      borderBottom: `2px solid ${config.colors?.BORDER_COLOR}`,
    }}>
      <h2 style={{ 
        fontSize: config.headerTypography?.FONT_SIZE,
        fontWeight: config.headerTypography?.FONT_WEIGHT,
      }}>
        Custom Timeline Header
      </h2>
    </div>
  );
};

export const CustomComponentExample = () => {
  return (
    <TimelineProvider>
      <CustomTimelineHeader />
      <Timeline height={400} />
    </TimelineProvider>
  );
};

// ============================================================================
// Example 4: Accessing State and Config Separately
// ============================================================================

const TimelineDebugInfo: React.FC = () => {
  const state = useTimelineState();
  const config = useTimelineConfig();
  
  return (
    <div style={{ padding: '10px', background: '#f0f0f0' }}>
      <h3>Timeline Debug Info</h3>
      <p>Current Second: {state.currentSecond}</p>
      <p>Container Width: {state.containerWidth}px</p>
      <p>Is Animating: {state.isAnimating ? 'Yes' : 'No'}</p>
      <p>Cell Width: {config.cellWidth}px</p>
      <p>Row Height: {config.rowHeight}px</p>
    </div>
  );
};

export const DebugExample = () => {
  return (
    <TimelineProvider>
      <TimelineDebugInfo />
      <Timeline height={400} />
    </TimelineProvider>
  );
};

// ============================================================================
// Example 5: Using HOC Pattern
// ============================================================================

interface MyTimelineProps {
  title: string;
  height: number;
}

const MyTimeline: React.FC<MyTimelineProps> = ({ title, height }) => {
  const { config } = useTimeline();
  
  return (
    <div>
      <h1 style={{ color: config.colors?.ACTIVE_CELL_TEXT }}>{title}</h1>
      <Timeline height={height} />
    </div>
  );
};

// Wrap with context provider
const MyTimelineWithContext = withTimeline(MyTimeline);

export const HOCExample = () => {
  const config: TimelineConfig = {
    colors: {
      ACTIVE_CELL_TEXT: '#1e40af',
    },
  };

  return (
    <MyTimelineWithContext 
      title="My Custom Timeline" 
      height={400}
      timelineConfig={config}
    />
  );
};

// ============================================================================
// Example 6: Theme Switching
// ============================================================================

export const ThemeSwitchExample = () => {
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

  const lightConfig: TimelineConfig = {
    colors: {
      ACTIVE_CELL_BG: '#10b981',
      INACTIVE_CELL_BG: '#ffffff',
      ACTIVE_CELL_TEXT: '#ffffff',
      INACTIVE_CELL_TEXT: '#1e293b',
      BACKGROUND_GRADIENT: 'linear-gradient(to bottom, #f8fafc 0%, #e2e8f0 100%)',
    },
  };

  const darkConfig: TimelineConfig = {
    colors: {
      ACTIVE_CELL_BG: '#3b82f6',
      INACTIVE_CELL_BG: '#1e293b',
      ACTIVE_CELL_TEXT: '#ffffff',
      INACTIVE_CELL_TEXT: '#cbd5e1',
      BACKGROUND_GRADIENT: 'linear-gradient(to bottom, #0f172a 0%, #1e293b 100%)',
      BORDER_COLOR: '#475569',
    },
  };

  return (
    <div>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme (Current: {theme})
      </button>
      <TimelineWithProvider 
        height={400}
        timelineConfig={theme === 'light' ? lightConfig : darkConfig}
      />
    </div>
  );
};

// ============================================================================
// Example 7: Using Utility Functions from Context
// ============================================================================

const DateUtilities: React.FC = () => {
  const { config } = useTimeline();
  
  const currentYear = new Date().getFullYear();
  const isLeap = config.isLeapYear(currentYear);
  const daysInFeb = config.getDaysInMonth(currentYear, 1);
  const weeksInYear = config.getWeeksInYear(currentYear);
  
  return (
    <div style={{ padding: '10px', background: '#f0f0f0', marginBottom: '10px' }}>
      <h3>Date Utilities from Context</h3>
      <p>{currentYear} is {isLeap ? 'a leap year' : 'not a leap year'}</p>
      <p>February {currentYear} has {daysInFeb} days</p>
      <p>{currentYear} has {weeksInYear} weeks</p>
      <p>21 becomes: {config.getOrdinalSuffix(21)}</p>
    </div>
  );
};

export const UtilitiesExample = () => {
  return (
    <TimelineProvider>
      <DateUtilities />
      <Timeline height={400} />
    </TimelineProvider>
  );
};

// ============================================================================
// Example 8: Responsive Timeline
// ============================================================================

export const ResponsiveExample = () => {
  const [windowWidth, setWindowWidth] = React.useState(window.innerWidth);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const config: TimelineConfig = {
    cellWidth: windowWidth < 768 ? 40 : 60,
    rowHeight: windowWidth < 768 ? 30 : 40,
    cellTypography: {
      FONT_SIZE: windowWidth < 768 ? '0.875rem' : '1.25rem',
    },
  };

  return <TimelineWithProvider height={400} timelineConfig={config} />;
};

// ============================================================================
// Export all examples
// ============================================================================

export default {
  BasicExample,
  CustomConfigExample,
  CustomComponentExample,
  DebugExample,
  HOCExample,
  ThemeSwitchExample,
  UtilitiesExample,
  ResponsiveExample,
};
