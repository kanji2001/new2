# Timeline Context API - Quick Reference

## 📦 Installation & Import

```tsx
// Default export (with context provider)
import Timeline from './components/timeline';

// Named exports
import { 
  TimelineProvider,
  useTimeline,
  useTimelineState,
  useTimelineConfig,
  withTimeline,
} from './components/timeline';
```

---

## 🚀 Quick Start (3 Ways)

### 1. Simplest (Recommended)
```tsx
import Timeline from './components/timeline';

<Timeline height={400} />
```

### 2. With Custom Config
```tsx
<Timeline 
  height={400}
  timelineConfig={{
    cellWidth: 80,
    colors: { ACTIVE_CELL_BG: '#10b981' }
  }}
/>
```

### 3. Manual Provider
```tsx
<TimelineProvider config={{ cellWidth: 80 }}>
  <Timeline height={400} />
</TimelineProvider>
```

---

## 🎣 Hooks Cheat Sheet

| Hook | Use Case | Returns |
|------|----------|---------|
| `useTimeline()` | Get both state and config | `{ state, config }` |
| `useTimelineState()` | Get runtime state only | `{ currentSecond, containerWidth, isAnimating }` |
| `useTimelineConfig()` | Get config/constants only | Full config object |

---

## ⚙️ Common Configurations

### Dark Theme
```tsx
timelineConfig={{
  colors: {
    INACTIVE_CELL_BG: '#1e293b',
    ACTIVE_CELL_TEXT: '#ffffff',
    BACKGROUND_GRADIENT: 'linear-gradient(to bottom, #0f172a, #1e293b)',
  }
}}
```

### Larger Cells
```tsx
timelineConfig={{
  cellWidth: 80,
  rowHeight: 50,
  cellTypography: { FONT_SIZE: '1.5rem' }
}}
```

### Mobile Responsive
```tsx
timelineConfig={{
  cellWidth: isMobile ? 40 : 60,
  rowHeight: isMobile ? 30 : 40,
}}
```

---

## 🎨 Accessing Config in Components

```tsx
function MyComponent() {
  const { config } = useTimeline();
  
  // Access any config value
  const cellWidth = config.cellWidth;
  const colors = config.colors;
  const isLeap = config.isLeapYear(2024);
  
  return <div style={{ color: colors.ACTIVE_CELL_TEXT }}>...</div>;
}
```

---

## 🔧 Utility Functions

```tsx
const { config } = useTimeline();

config.isLeapYear(2024)           // → true
config.getDaysInMonth(2024, 1)    // → 29
config.getWeekNumber(new Date())  // → Current week
config.getWeeksInYear(2024)       // → 52 or 53
config.getOrdinalSuffix(21)       // → "21st"
```

---

## 📊 Available Config Options

```tsx
{
  // Dimensions
  cellWidth: number              // Base cell width
  rowHeight: number              // Row height
  rowLabelWidth: number          // Label column width
  
  // Colors
  colors: {
    ACTIVE_CELL_BG              // Active cell background
    INACTIVE_CELL_BG            // Inactive cell background
    ACTIVE_CELL_TEXT            // Active cell text
    INACTIVE_CELL_TEXT          // Inactive cell text
    MARKER_COLOR                // Center marker color
    BORDER_COLOR                // Border color
    BACKGROUND_GRADIENT         // Container gradient
  }
  
  // Typography
  cellTypography: {
    FONT_SIZE                   // Cell font size
    FONT_WEIGHT                 // Cell font weight
    FONT_FAMILY                 // Cell font family
    LINE_HEIGHT                 // Cell line height
  }
  
  // Animation
  animation: {
    TRANSITION_DURATION         // CSS transition duration
    TRANSITION_EASING           // CSS easing function
  }
  
  // Spacing
  spacing: { ... }              // Border, margin, padding values
  
  // Z-index
  zIndex: { ... }               // Layer ordering
  
  // Month names
  monthNames: string[]          // Custom month names
}
```

---

## 🎯 Common Patterns

### Pattern 1: Theme Switcher
```tsx
const [theme, setTheme] = useState('light');
<Timeline timelineConfig={theme === 'light' ? lightConfig : darkConfig} />
```

### Pattern 2: Responsive
```tsx
const config = { cellWidth: windowWidth < 768 ? 40 : 60 };
<Timeline timelineConfig={config} />
```

### Pattern 3: Custom Component
```tsx
function CustomHeader() {
  const { config } = useTimeline();
  return <div style={{ color: config.colors.ACTIVE_CELL_TEXT }}>Header</div>;
}

<TimelineProvider>
  <CustomHeader />
  <Timeline height={400} />
</TimelineProvider>
```

### Pattern 4: HOC
```tsx
const EnhancedTimeline = withTimeline(MyTimeline);
<EnhancedTimeline timelineConfig={config} />
```

---

## ⚠️ Important Notes

1. **Default Export includes Provider** - No need to wrap manually
2. **All hooks require Provider** - Use inside `<TimelineProvider>`
3. **Config is memoized** - Performance optimized
4. **Type-safe** - Full TypeScript support
5. **Backward compatible** - Original Timeline still works

---

## 📚 Full Documentation

- [CONTEXT_API_DOCS.md](./CONTEXT_API_DOCS.md) - Complete guide
- [CONTEXT_EXAMPLES.tsx](./CONTEXT_EXAMPLES.tsx) - 8 working examples

---

## 🚨 Troubleshooting

**Error: "must be used within TimelineProvider"**
```tsx
// ❌ Wrong - no provider
const { config } = useTimeline();

// ✅ Correct
<TimelineProvider>
  <MyComponent /> {/* useTimeline() works here */}
</TimelineProvider>
```

**Config not updating?**
- Ensure config object reference changes
- Use `useMemo` for computed configs
- Check React DevTools for context value

---

**Need help? Check [CONTEXT_EXAMPLES.tsx](./CONTEXT_EXAMPLES.tsx) for complete working examples!**
