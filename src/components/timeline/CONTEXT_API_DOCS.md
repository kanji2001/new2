# Timeline Context API Documentation

## Overview

The Timeline component now includes a comprehensive **Context API** implementation that provides:

- ✅ **Centralized Configuration** - All constants and settings in one place
- ✅ **Runtime State Management** - Track animation state and dimensions
- ✅ **Theme Customization** - Easy theming and styling
- ✅ **Utility Functions** - Date/time calculations accessible anywhere
- ✅ **Zero Prop Drilling** - Access data from any nested component
- ✅ **Type Safety** - Full TypeScript support

---

## 🚀 Quick Start

### Basic Usage (Recommended)

```tsx
import Timeline from './components/timeline';

function App() {
  return <Timeline height={400} />;
}
```

The default export includes the `TimelineProvider` automatically.

---

## 📚 API Reference

### Components

#### `<TimelineWithProvider />` (Default Export)
Timeline component wrapped with context provider.

```tsx
import Timeline from './components/timeline';
<Timeline height={400} />
```

#### `<TimelineProvider>`
Context provider for timeline configuration and state.

```tsx
import { TimelineProvider, Timeline } from './components/timeline';

<TimelineProvider config={{ cellWidth: 80 }}>
  <Timeline height={400} />
</TimelineProvider>
```

**Props:**
- `children: ReactNode` - Child components
- `config?: TimelineConfig` - Optional configuration object

---

### Hooks

#### `useTimeline()`
Combined hook for state and configuration.

```tsx
import { useTimeline } from './components/timeline';

function MyComponent() {
  const { state, config } = useTimeline();
  
  return (
    <div>
      <p>Current Second: {state.currentSecond}</p>
      <p>Cell Width: {config.cellWidth}px</p>
    </div>
  );
}
```

**Returns:**
```typescript
{
  state: {
    currentSecond: number;
    containerWidth: number;
    isAnimating: boolean;
  },
  config: TimelineConfigContext
}
```

#### `useTimelineState()`
Access only runtime state.

```tsx
const { currentSecond, containerWidth, isAnimating } = useTimelineState();
```

#### `useTimelineConfig()`
Access only configuration and constants.

```tsx
const { colors, cellWidth, spacing, isLeapYear } = useTimelineConfig();
```

---

### Higher-Order Component

#### `withTimeline(Component)`
Wraps a component with `TimelineProvider`.

```tsx
import { withTimeline } from './components/timeline';

const MyTimeline = ({ title }) => {
  const { config } = useTimeline();
  return <h1 style={{ color: config.colors.ACTIVE_CELL_TEXT }}>{title}</h1>;
};

export default withTimeline(MyTimeline);
```

---

## ⚙️ Configuration Options

### `TimelineConfig` Interface

```typescript
interface TimelineConfig {
  // Dimensions
  cellWidth?: number;
  rowHeight?: number;
  rowLabelWidth?: number;
  
  // Cell widths (1.25x progression)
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
  
  // Z-index layering
  zIndex?: {
    ROW_LABEL?: number;
    CENTER_MARKER?: number;
    MARKER_ARROWS?: number;
    HEADER?: number;
  };
  
  // Month names
  monthNames?: readonly string[];
}
```

---

## 📖 Usage Examples

### Example 1: Custom Theme

```tsx
import { TimelineWithProvider } from './components/timeline';

const darkTheme = {
  colors: {
    ACTIVE_CELL_BG: '#3b82f6',
    INACTIVE_CELL_BG: '#1e293b',
    ACTIVE_CELL_TEXT: '#ffffff',
    INACTIVE_CELL_TEXT: '#cbd5e1',
    BACKGROUND_GRADIENT: 'linear-gradient(to bottom, #0f172a 0%, #1e293b 100%)',
  },
};

<TimelineWithProvider height={400} timelineConfig={darkTheme} />
```

### Example 2: Larger Cells

```tsx
const largeConfig = {
  cellWidth: 80,
  rowHeight: 50,
  cellTypography: {
    FONT_SIZE: '1.5rem',
    FONT_WEIGHT: 600,
  },
};

<TimelineWithProvider height={450} timelineConfig={largeConfig} />
```

### Example 3: Custom Component with Context

```tsx
import { useTimeline } from './components/timeline';

function TimelineStats() {
  const { state, config } = useTimeline();
  
  return (
    <div>
      <p>Current time: {state.currentSecond}s</p>
      <p>Cell width: {config.cellWidth}px</p>
      <p>Is leap year: {config.isLeapYear(2024) ? 'Yes' : 'No'}</p>
    </div>
  );
}
```

### Example 4: Responsive Timeline

```tsx
const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

const config = {
  cellWidth: isMobile ? 40 : 60,
  rowHeight: isMobile ? 30 : 40,
  cellTypography: {
    FONT_SIZE: isMobile ? '0.875rem' : '1.25rem',
  },
};

<TimelineWithProvider height={400} timelineConfig={config} />
```

---

## 🎯 Utility Functions

Available through `useTimelineConfig()`:

### `isLeapYear(year: number): boolean`
Check if a year is a leap year.

```tsx
const { isLeapYear } = useTimelineConfig();
isLeapYear(2024); // true
```

### `getDaysInMonth(year: number, month: number): number`
Get days in a specific month (0-indexed).

```tsx
const { getDaysInMonth } = useTimelineConfig();
getDaysInMonth(2024, 1); // 29 (February in leap year)
```

### `getWeekNumber(date: Date): number`
Get ISO week number (1-52/53).

```tsx
const { getWeekNumber } = useTimelineConfig();
getWeekNumber(new Date()); // Current week number
```

### `getWeeksInYear(year: number): number`
Get total weeks in a year.

```tsx
const { getWeeksInYear } = useTimelineConfig();
getWeeksInYear(2024); // 52 or 53
```

### `getOrdinalSuffix(n: number): string`
Convert number to ordinal (21 → "21st").

```tsx
const { getOrdinalSuffix } = useTimelineConfig();
getOrdinalSuffix(21); // "21st"
```

---

## 🎨 Best Practices

### 1. **Use Default Export for Simple Cases**
```tsx
import Timeline from './components/timeline';
<Timeline height={400} />
```

### 2. **Use Provider for Custom Configuration**
```tsx
import { TimelineProvider, Timeline } from './components/timeline';

<TimelineProvider config={myConfig}>
  <CustomHeader />
  <Timeline height={400} />
</TimelineProvider>
```

### 3. **Use Hooks in Nested Components**
```tsx
function NestedComponent() {
  const { config } = useTimeline();
  // No need to pass props!
}
```

### 4. **Use HOC for Reusable Components**
```tsx
const MyCustomTimeline = withTimeline(MyComponent);
<MyCustomTimeline timelineConfig={config} />
```

---

## 🚨 Error Handling

All hooks throw errors if used outside `TimelineProvider`:

```tsx
// ❌ Error: must be used within TimelineProvider
const { state } = useTimelineState(); 

// ✅ Correct usage
<TimelineProvider>
  <MyComponent /> {/* Can use hooks here */}
</TimelineProvider>
```

---

## 📦 Complete Example

See [CONTEXT_EXAMPLES.tsx](./CONTEXT_EXAMPLES.tsx) for 8 comprehensive examples including:
- Basic usage
- Custom configuration
- Custom components
- Debug info
- HOC pattern
- Theme switching
- Utility functions
- Responsive design

---

## 🔄 Migration Guide

### Before (Props)
```tsx
<Timeline 
  height={400}
  cellWidth={60}
  colors={customColors}
/>
```

### After (Context)
```tsx
<TimelineWithProvider 
  height={400}
  timelineConfig={{
    cellWidth: 60,
    colors: customColors,
  }}
/>
```

---

## 📝 Type Exports

All types are fully exported:

```tsx
import type {
  TimelineConfig,
  TimelineConfigContext,
  TimelineContextValue,
  TimelineProviderProps,
} from './components/timeline';
```

---

## ✅ Benefits

1. **No Prop Drilling** - Access config from any component
2. **Type Safety** - Full TypeScript support
3. **Performance** - Memoized values with useMemo
4. **Flexibility** - Multiple usage patterns (hooks, HOC, provider)
5. **Maintainability** - Single source of truth
6. **Testability** - Easy to mock context in tests
7. **Backward Compatible** - Original Timeline still works

---

## 🎯 Summary

The Timeline Context API provides a professional, scalable solution for managing timeline configuration and state. It follows React best practices and provides multiple patterns for different use cases.

**Start simple, scale as needed!**
