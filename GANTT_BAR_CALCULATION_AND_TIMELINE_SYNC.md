# Gantt Bar Calculation and Timeline Synchronization - Complete Technical Guide

## Overview

This document explains how the Gantt chart system achieves **perfect pixel-accurate bar positioning** based on start/end times (down to the millisecond/second level) and how bars stay synchronized with the footer timeline across all time units (seconds, minutes, hours, days, weeks, months, years, decades, centuries).

---

## Table of Contents

1. [Core Concepts](#core-concepts)
2. [Bar Position Calculation](#bar-position-calculation)
3. [Timeline Synchronization](#timeline-synchronization)
4. [Time Unit System](#time-unit-system)
5. [Synchronization Mechanism](#synchronization-mechanism)
6. [Implementation Guide](#implementation-guide)
7. [Code Examples](#code-examples)

---

## Core Concepts

### 1. **Unified Time Reference: `currentTime`**

Both the Gantt bars and the footer timeline use the **same `currentTime` reference**:

```typescript
const [currentTime, setCurrentTime] = useState(new Date());

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTime(new Date());
  }, 100);
  return () => clearInterval(interval);
}, []);
```

This `currentTime` is:
- Updated every 100ms for smooth visual updates
- Passed to both `GanttBars` and `FooterTimeline` components
- Used as the **center reference point** (center marker at 50% of screen)

### 2. **Center-Marker Coordinate System**

The system uses a **center-based coordinate system**:
- **Center of screen = `currentTime`** (red vertical line at 50% width)
- Bars are positioned relative to this center
- Timeline cells scroll to keep the current time at center

### 3. **Time Unit Multipliers**

Each time unit has a **cell width multiplier**:

```typescript
const getCellWidthMultiplier = (unit: string | null): number => {
  switch (unit) {
    case 'second': return 1;      // Base width
    case 'minute': return 1.5;    // 50% wider
    case 'hour': return 2.0;      // 2x wider
    case 'day': return 2.5;       // 2.5x wider
    case 'week': return 3.5;      // 3.5x wider
    case 'month': return 3.0;     // 3x wider
    case 'year': return 4.0;      // 4x wider
    case 'decade': return 4.5;    // 4.5x wider
    case 'century': return 5.0;   // 5x wider
    default: return 1;
  }
};
```

**Actual cell width** = `baseCellWidth × multiplier`

---

## Bar Position Calculation

### Formula Overview

The bar position calculation happens in `GanttBars.tsx` → `calculateBarPosition()`:

```typescript
const calculateBarPosition = (node: FlatNode) => {
  // 1. Parse dates to timestamps (milliseconds)
  const startTime = parseISODate(node.startDate)?.getTime();
  const endTime = parseISODate(node.endDate)?.getTime();

  // 2. Get unit duration (milliseconds per unit)
  let unitDuration: number;
  switch (activeTimeUnit) {
    case 'second': unitDuration = 1000; break;
    case 'minute': unitDuration = 60 * 1000; break;
    case 'hour': unitDuration = 60 * 60 * 1000; break;
    case 'day': unitDuration = 24 * 60 * 60 * 1000; break;
    // ... etc
  }

  // 3. Calculate offset from currentTime (center reference)
  const startOffset = ((startTime - currentTime.getTime()) / unitDuration) * actualCellWidth;
  
  // 4. Calculate bar width based on duration
  const barDuration = ((endTime - startTime) / unitDuration) * actualCellWidth;
  const barWidth = Math.max(barDuration, 2); // Minimum 2px for visibility

  return { startOffset, barWidth };
};
```

### Step-by-Step Breakdown

#### Step 1: Time to Milliseconds

Convert all dates to **millisecond timestamps** for precise calculation:

```typescript
const now = currentTime.getTime();           // e.g., 1704067200000
const startTime = parseISODate(node.startDate)?.getTime(); // e.g., 1704066900000
const endTime = parseISODate(node.endDate)?.getTime();     // e.g., 1704067800000
```

#### Step 2: Unit Duration in Milliseconds

Calculate how many milliseconds represent **one unit** in the selected time scale:

```typescript
// Examples:
// Second: 1000 ms = 1 second
// Minute: 60,000 ms = 1 minute
// Hour: 3,600,000 ms = 1 hour
// Day: 86,400,000 ms = 1 day
```

#### Step 3: Calculate Horizontal Offset (startOffset)

The offset is the **distance from center** (currentTime) to the bar's start position:

```typescript
const startOffset = ((startTime - now) / unitDuration) * actualCellWidth;
```

**Example:**
- `currentTime` = `2024-01-01T10:00:00Z` (center)
- `startDate` = `2024-01-01T09:59:30Z` (30 seconds before)
- `unitDuration` = 1000 ms (seconds)
- `actualCellWidth` = 40px
- `startOffset` = `((1704067170000 - 1704067200000) / 1000) * 40`
- `startOffset` = `(-30000 / 1000) * 40` = `-30 * 40` = **-1200px** (left of center)

#### Step 4: Calculate Bar Width

The bar width represents the **duration** of the task:

```typescript
const barDuration = ((endTime - startTime) / unitDuration) * actualCellWidth;
```

**Example:**
- `startTime` = `1704067170000`
- `endTime` = `1704067230000` (60 seconds later)
- `duration` = 60000 ms = 60 seconds
- `barDuration` = `(60000 / 1000) * 40` = `60 * 40` = **2400px**

#### Step 5: Apply CSS Positioning

The bar is positioned using CSS `left` with a `calc()` expression:

```typescript
const barLeft = `calc(50% + ${startOffset}px - ${DRAWER_WIDTH / 2}px)`;
```

**Breakdown:**
- `50%` = Center of screen (currentTime position)
- `+ ${startOffset}px` = Offset from center (negative = left, positive = right)
- `- ${DRAWER_WIDTH / 2}px` = Adjust for sidebar width (if sidebar is 220px, subtract 110px)

### Precision Guarantee

**Why this is pixel-perfect:**

1. **Millisecond precision**: All calculations use `getTime()` which returns milliseconds since epoch
2. **No rounding errors**: Calculations use floating-point division, only rounded at final CSS
3. **Exact unit alignment**: Division by `unitDuration` ensures bars align with timeline cells
4. **Center reference**: Using `currentTime` as center eliminates cumulative errors

---

## Timeline Synchronization

### How Timeline Scrolls to Current Time

The footer timeline uses **GPU-accelerated transforms** to smoothly scroll and keep the current time at center.

### Timeline Sync Hook Pattern

Each time unit has a sync hook (e.g., `useTimelineSync`, `useTimelineMinuteSync`):

```typescript
export const useTimelineSync = ({
  scrollContainerRef,
  wrapperRef,
  cellWidth,
  isVisible = true,
}: UseTimelineSyncParams) => {
  useEffect(() => {
    const container = scrollContainerRef.current;
    const wrapper = wrapperRef.current;
    
    if (!container || !wrapper || !isVisible) return;

    const syncTransformToCurrentSecond = (now: Date): number => {
      // 1. Calculate fractional seconds (e.g., 28.5 = 28 seconds + 500ms)
      const { totalSeconds } = calculateFractionalSeconds(now);
      
      // 2. Measure actual child width (may differ from cellWidth due to borders)
      const childWidth = measureChildWidth(wrapper, cellWidth);
      
      // 3. Find the base index (which cell contains the current second)
      const baseIndex = 60 + Math.floor(totalSeconds); // 60 = offset for center alignment
      const frac = totalSeconds - Math.floor(totalSeconds); // Fractional part (0-1)
      
      // 4. Calculate center offset (half container width)
      const centerOffset = container.offsetWidth / 2;
      
      // 5. Calculate target offset to center the current cell
      const targetOffset = calculateTargetOffset({
        wrapper,
        baseIndex,
        frac,  // Smooth interpolation within cell (0 = left edge, 1 = right edge)
        cellWidth: childWidth,
        centerOffset,
      });

      // 6. Apply GPU-accelerated transform
      wrapper.style.transform = `translate3d(${-targetOffset}px, 0, 0)`;

      return Math.floor(totalSeconds);
    };

    // 7. Use requestAnimationFrame for smooth 60fps animation
    let animationFrameId = 0;
    const animate = () => {
      const now = new Date();
      syncTransformToCurrentSecond(now);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [cellWidth, scrollContainerRef, wrapperRef, isVisible]);
};
```

### Fractional Time Calculation

For smooth scrolling within a cell, the system calculates **fractional time**:

**For seconds:**
```typescript
const currentSecond = date.getSeconds();        // e.g., 28
const currentMillisecond = date.getMilliseconds(); // e.g., 500
const totalSeconds = currentSecond + currentMillisecond / 1000; // 28.5
```

**For minutes:**
```typescript
const currentMinute = now.getMinutes();        // e.g., 45
const currentSecond = now.getSeconds();        // e.g., 30
const currentMillisecond = now.getMilliseconds(); // e.g., 250
const totalMinutes = currentMinute + currentSecond / 60 + currentMillisecond / 60000; // 45.5042
```

This allows the timeline to **smoothly scroll within a cell** as time progresses, not just jump between cells.

### Target Offset Calculation

The `calculateTargetOffset` function computes exactly where to position the wrapper:

```typescript
export const calculateTargetOffset = ({
  wrapper,
  baseIndex,
  frac,
  cellWidth,
  centerOffset,
}: {
  wrapper: HTMLDivElement;
  baseIndex: number;
  frac: number;  // 0-1, position within cell
  cellWidth: number;
  centerOffset: number;
}): number => {
  const targetEl = wrapper.children[baseIndex] as HTMLElement | undefined;
  
  if (targetEl) {
    const elementLeft = targetEl.offsetLeft;
    // Align element's left edge at center when frac=0,
    // and element's right edge at center when frac=1
    return elementLeft + frac * cellWidth - centerOffset;
  }
  
  // Fallback: compute via index
  const fractionalIndex = 60 + baseIndex - 60;
  return fractionalIndex * cellWidth - centerOffset;
};
```

**Explanation:**
- `elementLeft` = Absolute position of the cell's left edge
- `frac * cellWidth` = Offset within the cell (0 = left, 1 = right)
- `- centerOffset` = Shift left by half container width to center it

---

## Time Unit System

### Cell Width Multipliers

The system uses **consistent multipliers** to ensure bars and timeline stay aligned:

| Time Unit | Multiplier | Cell Width (base=40px) | Unit Duration (ms) |
|-----------|-----------|------------------------|-------------------|
| Second    | 1.0x      | 40px                   | 1,000 ms          |
| Minute    | 1.5x      | 60px                   | 60,000 ms         |
| Hour      | 2.0x      | 80px                   | 3,600,000 ms      |
| Day       | 2.5x      | 100px                  | 86,400,000 ms     |
| Week      | 3.5x      | 140px                  | 604,800,000 ms    |
| Month     | 3.0x      | 120px                  | ~2,592,000,000 ms |
| Year      | 4.0x      | 160px                  | ~31,536,000,000 ms|
| Decade    | 4.5x      | 180px                  | ~315,360,000,000 ms|
| Century   | 5.0x      | 200px                  | ~3,153,600,000,000 ms|

### Why Multipliers Matter

**Bar width calculation uses the same multipliers:**

```typescript
const actualCellWidth = cellWidth * getCellWidthMultiplier(activeTimeUnit);
const startOffset = ((startTime - now) / unitDuration) * actualCellWidth;
```

This ensures:
- **1 second** = same pixel width in bars and timeline
- **1 minute** = 1.5x wider, consistent in both
- Bars **perfectly align** with timeline cell boundaries

---

## Synchronization Mechanism

### Three-Way Synchronization

The system maintains synchronization across **three layers**:

1. **Footer Timeline** → Scrolls to keep current time at center
2. **Gantt Grid Lines** → Vertical lines align with timeline cells
3. **Gantt Bars** → Positioned using same calculation as grid

### Shared Configuration Context

All components read from the same `GanttConfigContext`:

```typescript
const { selectedTimeUnit, cellWidth, getCellWidthMultiplier } = useGanttConfig();
const actualCellWidth = cellWidth * getCellWidthMultiplier(selectedTimeUnit);
```

**When time unit changes:**
1. Context updates `selectedTimeUnit`
2. All components re-render with new `actualCellWidth`
3. Bars recalculate positions
4. Timeline switches to corresponding sync hook
5. Grid lines regenerate with new cells

### Real-Time Updates

**Timeline sync (60fps via requestAnimationFrame):**
- Updates every ~16ms (60 frames per second)
- Smooth scrolling as time progresses
- Fractional positioning for sub-unit precision

**Bar updates (100ms interval):**
- `currentTime` updates every 100ms
- Bars recalculate position when `currentTime` changes
- React re-renders bars at new positions

**Grid sync (same as timeline):**
- Uses same sync hooks as timeline
- Vertical lines stay aligned with timeline cells

---

## Implementation Guide

### Step 1: Setup Time Reference

Create a shared `currentTime` state:

```typescript
const [currentTime, setCurrentTime] = useState(new Date());

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTime(new Date());
  }, 100); // Update every 100ms for smooth updates
  return () => clearInterval(interval);
}, []);
```

### Step 2: Define Time Unit Configuration

Create a configuration system:

```typescript
interface TimeUnitConfig {
  unitDuration: number;      // Milliseconds per unit
  cellWidthMultiplier: number; // Width multiplier
}

const TIME_UNITS: Record<string, TimeUnitConfig> = {
  second: { unitDuration: 1000, cellWidthMultiplier: 1.0 },
  minute: { unitDuration: 60 * 1000, cellWidthMultiplier: 1.5 },
  hour: { unitDuration: 60 * 60 * 1000, cellWidthMultiplier: 2.0 },
  day: { unitDuration: 24 * 60 * 60 * 1000, cellWidthMultiplier: 2.5 },
  // ... etc
};
```

### Step 3: Implement Bar Position Calculator

```typescript
function calculateBarPosition(
  startDate: Date | string,
  endDate: Date | string,
  currentTime: Date,
  selectedTimeUnit: string,
  baseCellWidth: number
) {
  // 1. Convert to timestamps
  const startTime = new Date(startDate).getTime();
  const endTime = new Date(endDate).getTime();
  const now = currentTime.getTime();

  // 2. Get unit config
  const config = TIME_UNITS[selectedTimeUnit] || TIME_UNITS.second;
  const actualCellWidth = baseCellWidth * config.cellWidthMultiplier;

  // 3. Calculate offset from center
  const startOffset = ((startTime - now) / config.unitDuration) * actualCellWidth;

  // 4. Calculate bar width
  const duration = endTime - startTime;
  const barWidth = (duration / config.unitDuration) * actualCellWidth;

  return {
    startOffset,  // Pixels from center (negative = left, positive = right)
    barWidth,     // Width in pixels
  };
}
```

### Step 4: Create Timeline Sync Hook

```typescript
function useTimelineSync({
  containerRef,
  wrapperRef,
  cellWidth,
  timeUnit,
  isVisible,
}: {
  containerRef: RefObject<HTMLDivElement>;
  wrapperRef: RefObject<HTMLDivElement>;
  cellWidth: number;
  timeUnit: string;
  isVisible?: boolean;
}) {
  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;
    if (!container || !wrapper || !isVisible) return;

    const config = TIME_UNITS[timeUnit] || TIME_UNITS.second;

    const sync = () => {
      const now = new Date();
      
      // Calculate current time in selected unit (with fractional part)
      let totalUnits: number;
      if (timeUnit === 'second') {
        totalUnits = now.getSeconds() + now.getMilliseconds() / 1000;
      } else if (timeUnit === 'minute') {
        totalUnits = now.getMinutes() + now.getSeconds() / 60 + now.getMilliseconds() / 60000;
      }
      // ... handle other units

      const baseIndex = Math.floor(totalUnits); // Which cell
      const frac = totalUnits - baseIndex;      // Position within cell (0-1)

      // Find the cell element
      const targetEl = wrapper.children[baseIndex] as HTMLElement;
      if (!targetEl) return;

      const elementLeft = targetEl.offsetLeft;
      const actualCellWidth = cellWidth * config.cellWidthMultiplier;
      const centerOffset = container.offsetWidth / 2;

      // Calculate transform to center current time
      const targetOffset = elementLeft + frac * actualCellWidth - centerOffset;

      // Apply GPU-accelerated transform
      wrapper.style.transform = `translate3d(${-targetOffset}px, 0, 0)`;
    };

    // Sync every frame (60fps)
    let animationFrameId = requestAnimationFrame(function animate() {
      sync();
      animationFrameId = requestAnimationFrame(animate);
    });

    return () => cancelAnimationFrame(animationFrameId);
  }, [containerRef, wrapperRef, cellWidth, timeUnit, isVisible]);
}
```

### Step 5: Render Bars with Calculated Positions

```typescript
function GanttBars({ tasks, currentTime, selectedTimeUnit, baseCellWidth }) {
  const DRAWER_WIDTH = 220; // Sidebar width

  return (
    <Box>
      {tasks.map((task, index) => {
        const { startOffset, barWidth } = calculateBarPosition(
          task.startDate,
          task.endDate,
          currentTime,
          selectedTimeUnit,
          baseCellWidth
        );

        // Position bar relative to center
        const barLeft = `calc(50% + ${startOffset}px - ${DRAWER_WIDTH / 2}px)`;

        return (
          <Box
            key={task.id}
            sx={{
              position: 'absolute',
              left: barLeft,
              top: `${index * ROW_HEIGHT}px`,
              width: `${barWidth}px`,
              height: `${ROW_HEIGHT - 4}px`,
              backgroundColor: task.color,
            }}
          />
        );
      })}
    </Box>
  );
}
```

### Step 6: Render Timeline with Sync

```typescript
function FooterTimeline({ selectedTimeUnit, baseCellWidth, currentTime }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const config = TIME_UNITS[selectedTimeUnit] || TIME_UNITS.second;
  const actualCellWidth = baseCellWidth * config.cellWidthMultiplier;

  // Generate cells for current time unit
  const cells = generateCells(selectedTimeUnit);

  // Sync timeline to current time
  useTimelineSync({
    containerRef,
    wrapperRef,
    cellWidth: actualCellWidth,
    timeUnit: selectedTimeUnit,
    isVisible: true,
  });

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '30px',
      }}
    >
      <Box
        ref={wrapperRef}
        sx={{
          display: 'flex',
          willChange: 'transform',
        }}
      >
        {cells.map((cell, index) => (
          <Box
            key={cell.id}
            sx={{
              minWidth: actualCellWidth,
              width: actualCellWidth,
              height: '100%',
              borderRight: '1px solid #e6e6e6',
            }}
          >
            {cell.label}
          </Box>
        ))}
      </Box>

      {/* Center marker (red line at 50%) */}
      <Box
        sx={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: '2px',
          backgroundColor: '#ef4444',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
}
```

---

## Code Examples

### Complete Bar Calculation Function

```typescript
/**
 * Calculates exact pixel position and width for a Gantt bar
 * @param node - Task/node with startDate and endDate
 * @param currentTime - Reference time (center of screen)
 * @param selectedTimeUnit - Active time unit (second, minute, hour, etc.)
 * @param baseCellWidth - Base cell width in pixels
 * @param multipliers - Map of time unit to width multiplier
 * @returns Object with startOffset (px from center) and barWidth (px)
 */
function calculateBarPosition(
  node: { startDate: Date | string; endDate: Date | string },
  currentTime: Date,
  selectedTimeUnit: string,
  baseCellWidth: number,
  multipliers: Record<string, number>
): { startOffset: number; barWidth: number } | null {
  // 1. Parse dates
  const startTime = new Date(node.startDate).getTime();
  const endTime = new Date(node.endDate).getTime();
  const now = currentTime.getTime();

  if (isNaN(startTime) || isNaN(endTime)) {
    return null;
  }

  // 2. Get unit duration (milliseconds)
  const unitDurations: Record<string, number> = {
    second: 1000,
    minute: 60 * 1000,
    hour: 60 * 60 * 1000,
    day: 24 * 60 * 60 * 1000,
    week: 7 * 24 * 60 * 60 * 1000,
    month: 30 * 24 * 60 * 60 * 1000, // Approximate
    year: 365 * 24 * 60 * 60 * 1000, // Approximate
    decade: 10 * 365 * 24 * 60 * 60 * 1000,
    century: 100 * 365 * 24 * 60 * 60 * 1000,
  };

  const unitDuration = unitDurations[selectedTimeUnit] || 1000;
  const multiplier = multipliers[selectedTimeUnit] || 1;
  const actualCellWidth = baseCellWidth * multiplier;

  // 3. Calculate offset from center (negative = left, positive = right)
  const startOffset = ((startTime - now) / unitDuration) * actualCellWidth;

  // 4. Calculate bar width based on duration
  const duration = endTime - startTime;
  const barWidth = Math.max((duration / unitDuration) * actualCellWidth, 2); // Min 2px

  return { startOffset, barWidth };
}
```

### Timeline Sync Hook (Complete)

```typescript
/**
 * Synchronizes timeline scrolling with real-time
 * Uses GPU-accelerated transforms for 60fps smooth animation
 */
function useTimelineSync({
  containerRef,
  wrapperRef,
  cellWidth,
  timeUnit,
  isVisible = true,
}: {
  containerRef: RefObject<HTMLDivElement>;
  wrapperRef: RefObject<HTMLDivElement>;
  cellWidth: number;
  timeUnit: string;
  isVisible?: boolean;
}) {
  useEffect(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;
    if (!container || !wrapper || !isVisible) return;

    const multipliers: Record<string, number> = {
      second: 1.0,
      minute: 1.5,
      hour: 2.0,
      day: 2.5,
      week: 3.5,
      month: 3.0,
      year: 4.0,
      decade: 4.5,
      century: 5.0,
    };

    const multiplier = multipliers[timeUnit] || 1.0;
    const actualCellWidth = cellWidth * multiplier;

    const sync = () => {
      const now = new Date();
      let totalUnits: number;
      let unitsPerCycle: number;

      // Calculate current time in selected unit (with fractional part)
      switch (timeUnit) {
        case 'second':
          totalUnits = now.getSeconds() + now.getMilliseconds() / 1000;
          unitsPerCycle = 60;
          break;
        case 'minute':
          totalUnits = now.getMinutes() + now.getSeconds() / 60 + now.getMilliseconds() / 60000;
          unitsPerCycle = 60;
          break;
        case 'hour':
          totalUnits = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
          unitsPerCycle = 24;
          break;
        case 'day':
          totalUnits = now.getDate() + now.getHours() / 24 + now.getMinutes() / 1440;
          unitsPerCycle = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
          break;
        // ... handle other units
        default:
          totalUnits = now.getSeconds() + now.getMilliseconds() / 1000;
          unitsPerCycle = 60;
      }

      // Find which cell contains the current time
      const baseIndex = Math.floor(totalUnits);
      const frac = totalUnits - baseIndex; // Fractional position within cell (0-1)

      // Offset for center alignment (wrap around for infinite scroll)
      const centerOffset = unitsPerCycle; // Center cell index
      const wrappedIndex = (baseIndex % unitsPerCycle) + centerOffset;

      // Find the cell element
      const targetEl = wrapper.children[wrappedIndex] as HTMLElement;
      if (!targetEl) return;

      const elementLeft = targetEl.offsetLeft;
      const containerCenter = container.offsetWidth / 2;

      // Calculate transform to center current time
      // elementLeft + (frac * actualCellWidth) = exact position of current time
      // Subtract containerCenter to center it
      const targetOffset = elementLeft + frac * actualCellWidth - containerCenter;

      // Apply GPU-accelerated transform (smooth 60fps)
      wrapper.style.transform = `translate3d(${-targetOffset}px, 0, 0)`;
      wrapper.style.willChange = 'transform';
    };

    // Sync every frame for smooth animation
    let animationFrameId = requestAnimationFrame(function animate() {
      sync();
      animationFrameId = requestAnimationFrame(animate);
    });

    return () => cancelAnimationFrame(animationFrameId);
  }, [containerRef, wrapperRef, cellWidth, timeUnit, isVisible]);
}
```

---

## Key Design Principles

### 1. **Single Source of Truth**

- **`currentTime`** is the single reference point
- All calculations derive from this time
- No multiple time sources that can drift

### 2. **Mathematical Precision**

- Use **milliseconds** for all calculations
- Convert to pixels only at the final step
- Avoid rounding until CSS application

### 3. **Consistent Multipliers**

- Same multipliers for bars and timeline
- Ensures 1:1 pixel alignment
- Time unit changes don't break alignment

### 4. **Center-Based Positioning**

- Center = `currentTime` = 50% screen width
- All positions calculated relative to center
- Easy to understand and debug

### 5. **GPU Acceleration**

- Use `transform: translate3d()` for timeline scrolling
- `requestAnimationFrame` for 60fps updates
- Hardware acceleration for smooth performance

### 6. **Fractional Time Support**

- Calculate fractional position within cells
- Smooth scrolling as time progresses
- No visible jumps between cells

---

## Common Pitfalls & Solutions

### Pitfall 1: Timezone Confusion

**Problem:** Dates from backend include timezone, frontend calculations become incorrect.

**Solution:** Use `parseISODate` that strips timezone and treats as local time:

```typescript
function parseISODate(value: string | Date): Date | null {
  if (!value) return null;
  if (value instanceof Date) return value;
  
  // Strip timezone to treat as LOCAL time
  let localDateString = String(value);
  if (/[zZ]$/.test(localDateString)) {
    localDateString = localDateString.slice(0, -1); // Remove Z
  }
  
  // Parse as local time
  return new Date(localDateString);
}
```

### Pitfall 2: Cell Width Mismatch

**Problem:** Bars don't align with timeline cells.

**Solution:** Always use the same `actualCellWidth` calculation:

```typescript
// ✅ CORRECT: Use same calculation everywhere
const actualCellWidth = baseCellWidth * getCellWidthMultiplier(timeUnit);

// ❌ WRONG: Different calculations
const barWidth = baseCellWidth * 1.5;  // Hardcoded multiplier
const timelineWidth = baseCellWidth * getCellWidthMultiplier(timeUnit);  // Different!
```

### Pitfall 3: Cumulative Rounding Errors

**Problem:** Small rounding errors accumulate, causing drift.

**Solution:** Calculate from absolute timestamps, not relative:

```typescript
// ✅ CORRECT: Calculate from absolute time
const startOffset = ((startTime - now) / unitDuration) * actualCellWidth;

// ❌ WRONG: Relative calculations accumulate errors
let offset = 0;
offset += duration1 / unitDuration * cellWidth;
offset += duration2 / unitDuration * cellWidth; // Errors accumulate!
```

### Pitfall 4: Not Updating on Time Unit Change

**Problem:** Bars stay at old positions when time unit changes.

**Solution:** Recalculate positions when `selectedTimeUnit` changes:

```typescript
useEffect(() => {
  // Recalculate all bar positions
  const newPositions = tasks.map(task => 
    calculateBarPosition(task, currentTime, selectedTimeUnit, baseCellWidth)
  );
  setBarPositions(newPositions);
}, [selectedTimeUnit, currentTime, tasks]);
```

---

## Performance Optimization

### 1. Memoization

Memoize expensive calculations:

```typescript
const barPositions = useMemo(() => {
  return visibleNodes.map(node => 
    calculateBarPosition(node, currentTime, selectedTimeUnit, baseCellWidth)
  );
}, [visibleNodes, currentTime, selectedTimeUnit, baseCellWidth]);
```

### 2. RequestAnimationFrame Throttling

Timeline sync already uses `requestAnimationFrame` (60fps). For bar updates, consider throttling:

```typescript
const [currentTime, setCurrentTime] = useState(new Date());

useEffect(() => {
  let lastUpdate = 0;
  const interval = setInterval(() => {
    const now = Date.now();
    if (now - lastUpdate >= 100) { // Update max every 100ms
      setCurrentTime(new Date());
      lastUpdate = now;
    }
  }, 16); // Check every frame (16ms)
  return () => clearInterval(interval);
}, []);
```

### 3. Virtual Scrolling

For large datasets, only render visible bars:

```typescript
const visibleBars = useMemo(() => {
  const viewportStart = scrollLeft - DRAWER_WIDTH;
  const viewportEnd = scrollLeft + viewportWidth;
  
  return bars.filter(bar => {
    const barStart = 50 * viewportWidth / 100 + bar.startOffset;
    const barEnd = barStart + bar.barWidth;
    return barEnd >= viewportStart && barStart <= viewportEnd;
  });
}, [bars, scrollLeft, viewportWidth]);
```

---

## Testing & Validation

### Test Cases

1. **Precision Test:**
   ```typescript
   // Bar at exactly 30 seconds from now
   const task = {
     startDate: new Date(Date.now() + 30000),
     endDate: new Date(Date.now() + 90000),
   };
   const position = calculateBarPosition(task, new Date(), 'second', 40, multipliers);
   // Should be exactly 30 cells (1200px) to the right of center
   expect(position.startOffset).toBeCloseTo(1200, 1);
   ```

2. **Alignment Test:**
   ```typescript
   // Bar should align with timeline cell boundaries
   const task = {
     startDate: new Date('2024-01-01T10:00:00'),
     endDate: new Date('2024-01-01T10:01:00'),
   };
   // With 'minute' unit, bar should be exactly 1 cell wide
   const position = calculateBarPosition(task, currentTime, 'minute', 40, multipliers);
   expect(position.barWidth).toBe(60); // 40 * 1.5 = 60px
   ```

3. **Sync Test:**
   ```typescript
   // Timeline center marker should align with bar at currentTime
   // When a task starts at currentTime, its left edge should be at center
   const task = {
     startDate: currentTime,
     endDate: new Date(currentTime.getTime() + 60000),
   };
   const position = calculateBarPosition(task, currentTime, 'second', 40, multipliers);
   expect(position.startOffset).toBe(0); // At center
   ```

---

## Summary

The Gantt bar calculation and timeline synchronization system achieves **pixel-perfect accuracy** through:

1. **Unified time reference** (`currentTime`) shared across all components
2. **Center-based coordinate system** (50% = currentTime)
3. **Mathematical precision** (millisecond timestamps → pixel calculations)
4. **Consistent multipliers** (same cell widths for bars and timeline)
5. **GPU-accelerated animation** (60fps smooth scrolling via `requestAnimationFrame`)
6. **Fractional time support** (smooth scrolling within cells)

The key insight is that **bars and timeline use the exact same calculation formula**, ensuring they stay perfectly aligned regardless of time unit or zoom level.

---

## References

- Main implementation: `temp/src/components/GanttGrid/components/GanttBars.tsx`
- Timeline sync: `temp/src/components/FooterTimeline/hooks/useTimelineSync.ts`
- Grid lines: `temp/src/components/GanttGrid/components/GanttGridLines.tsx`
- Configuration: `temp/src/contexts/GanttConfigContext.tsx`

