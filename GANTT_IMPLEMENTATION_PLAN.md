# Advanced Gantt Chart Implementation Plan

## 🎯 Overview
Build a professional, multi-level Gantt chart with advanced features including hierarchical visualization, flexible time scales (seconds to centuries), calendar-aware calculations, drag-and-drop, dependencies, critical path, and export capabilities.

---

## 📊 Feature Breakdown

### **1. Multi-Level Hierarchy Visualization** 
**Priority: CRITICAL** | **Effort: 3 days**

#### Requirements:
- Expandable/collapsible hierarchy (Project → Module → SubModule → Task)
- Visual indentation for each level
- Expand/collapse icons (+/- buttons)
- Summary bars that aggregate child durations
- Parent bars show rollup of child items
- Smooth animations for expand/collapse

#### Components to Build:
```typescript
// 1.1 GanttRow.tsx - Single row in hierarchy
interface GanttRowProps {
  node: HierarchyNode;
  level: number; // 0=project, 1=module, 2=submodule, 3=task
  isExpanded: boolean;
  onToggle: (nodeId: string) => void;
  onBarClick: (node: HierarchyNode) => void;
}

// 1.2 GanttHierarchy.tsx - Full hierarchy tree
interface GanttHierarchyProps {
  project: Project;
  expandedNodes: Set<string>;
  onNodeToggle: (nodeId: string) => void;
}

// 1.3 GanttBar.tsx - Bar visualization
interface GanttBarProps {
  node: HierarchyNode;
  level: number;
  startDate: Date;
  endDate: Date;
  progress: number;
  isSummary: boolean; // Parent vs leaf node
}
```

#### Visual Design:
```
Level 0 (Project):     [████████████████████] 100%
  Level 1 (Module):    ├─ [███████████] 75%
    Level 2 (SubMod):  │  ├─ [██████] 50%
      Level 3 (Task):  │  │  ├─ [███] 30%
      Level 3 (Task):  │  │  └─ [████] 40%
    Level 2 (SubMod):  │  └─ [████████] 80%
  Level 1 (Module):    └─ [█████] 45%
```

---

### **2. Time Scale System (Seconds → Centuries)**
**Priority: HIGH** | **Effort: 4 days**

#### Requirements:
- Support 10 time units: seconds, minutes, hours, days, weeks, months, years, decades, centuries, millennia
- Auto-scale based on project duration
- Manual time unit selector
- Smart zoom (zoom in/out changes time unit)
- Smooth transitions between scales

#### Time Units Configuration:
```typescript
enum TimeUnit {
  SECOND = 'second',      // 1s - 59s
  MINUTE = 'minute',      // 1m - 59m
  HOUR = 'hour',          // 1h - 23h
  DAY = 'day',            // 1d - 365d
  WEEK = 'week',          // 1w - 52w
  MONTH = 'month',        // 1mo - 12mo
  YEAR = 'year',          // 1y - 10y
  DECADE = 'decade',      // 10y - 100y
  CENTURY = 'century',    // 100y - 1000y
  MILLENNIUM = 'millennium' // 1000y+
}

interface TimeScale {
  unit: TimeUnit;
  pixelsPerUnit: number;
  majorGridInterval: number;
  minorGridInterval: number;
  labelFormat: string; // moment.js format
}
```

#### Components to Build:
```typescript
// 2.1 TimeScaleSelector.tsx - Dropdown to select time unit
// 2.2 TimeScaleHeader.tsx - Timeline header with grid
// 2.3 SmartZoom.tsx - Zoom in/out buttons with auto-scale
// 2.4 TimeScaleCalculator.ts - Utility for calculations
```

#### Auto-Scale Logic:
```typescript
function autoSelectTimeScale(projectDuration: Duration): TimeUnit {
  const totalSeconds = durationToSeconds(projectDuration);
  
  if (totalSeconds < 60) return TimeUnit.SECOND;
  if (totalSeconds < 3600) return TimeUnit.MINUTE;
  if (totalSeconds < 86400) return TimeUnit.HOUR;
  if (totalSeconds < 604800) return TimeUnit.DAY;
  if (totalSeconds < 2592000) return TimeUnit.WEEK;
  if (totalSeconds < 31536000) return TimeUnit.MONTH;
  if (totalSeconds < 315360000) return TimeUnit.YEAR;
  if (totalSeconds < 3153600000) return TimeUnit.DECADE;
  if (totalSeconds < 31536000000) return TimeUnit.CENTURY;
  return TimeUnit.MILLENNIUM;
}
```

---

### **3. Calendar-Aware Calculations**
**Priority: HIGH** | **Effort: 3 days**

#### Requirements:
- Leap year detection (366 days vs 365 days)
- Month-specific day counts (28/29/30/31)
- Week calculations (52 or 53 weeks per year)
- Working days vs calendar days
- Holiday/weekend consideration
- Time zone support

#### Components to Build:
```typescript
// 3.1 CalendarCalculator.ts - Core calendar logic
class CalendarCalculator {
  isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }
  
  getDaysInMonth(month: number, year: number): number {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (month === 2 && this.isLeapYear(year)) return 29;
    return daysInMonth[month - 1];
  }
  
  getWeeksInYear(year: number): number {
    // ISO week calculation
    const jan1 = new Date(year, 0, 1);
    const dec31 = new Date(year, 11, 31);
    const jan1Day = jan1.getDay();
    const dec31Day = dec31.getDay();
    
    if (jan1Day === 4 || (this.isLeapYear(year) && jan1Day === 3)) {
      return 53;
    }
    if (dec31Day === 4 || (this.isLeapYear(year) && dec31Day === 5)) {
      return 53;
    }
    return 52;
  }
  
  addWorkingDays(date: Date, days: number, holidays: Date[]): Date {
    // Skip weekends and holidays
  }
  
  getWorkingDaysBetween(start: Date, end: Date, holidays: Date[]): number {
    // Calculate working days excluding weekends and holidays
  }
}

// 3.2 CalendarGrid.tsx - Visual calendar grid overlay
// 3.3 LeapYearIndicator.tsx - Highlight leap years
// 3.4 MonthBoundaries.tsx - Show month boundaries
```

#### Visual Indicators:
```
2024 (Leap Year - 366 days) [🗓️]
├─ Jan (31 days)
├─ Feb (29 days) [👈 Leap indicator]
├─ Mar (31 days)
...
├─ Dec (31 days)
└─ Weeks: 52
```

---

### **4. Drag to Resize/Move with Date Constraints**
**Priority: MEDIUM** | **Effort: 4 days**

#### Requirements:
- Drag bar to move start/end dates
- Resize handles to adjust duration
- Snap to grid (day/week/month boundaries)
- Respect dependencies (can't move before predecessor)
- Respect calendar constraints (working days only)
- Visual feedback during drag
- Update child items when parent moves

#### Components to Build:
```typescript
// 4.1 DraggableGanttBar.tsx - Bar with drag handlers
interface DraggableGanttBarProps {
  node: HierarchyNode;
  onDragStart: (node: HierarchyNode) => void;
  onDragMove: (node: HierarchyNode, newStart: Date, newEnd: Date) => void;
  onDragEnd: (node: HierarchyNode, finalStart: Date, finalEnd: Date) => void;
  onResizeStart: (node: HierarchyNode, handle: 'start' | 'end') => void;
  onResizeMove: (node: HierarchyNode, newDate: Date, handle: 'start' | 'end') => void;
  onResizeEnd: (node: HierarchyNode, finalDate: Date, handle: 'start' | 'end') => void;
  constraints: DateConstraints;
}

interface DateConstraints {
  minDate: Date; // Earliest allowed date (dependency constraint)
  maxDate: Date; // Latest allowed date (deadline constraint)
  workingDaysOnly: boolean;
  holidays: Date[];
  snapToGrid: 'day' | 'week' | 'month';
}

// 4.2 DragConstraintValidator.ts - Validate drag operations
// 4.3 DragFeedback.tsx - Visual ghost bar during drag
```

#### Drag Behavior:
```typescript
function handleBarDrag(node: HierarchyNode, newStartDate: Date) {
  // 1. Check dependency constraints
  const minDate = getMinAllowedDate(node.dependencies);
  if (newStartDate < minDate) {
    newStartDate = minDate;
  }
  
  // 2. Snap to grid
  newStartDate = snapToGrid(newStartDate, 'day');
  
  // 3. Update node dates
  const duration = node.endDate - node.startDate;
  node.startDate = newStartDate;
  node.endDate = new Date(newStartDate.getTime() + duration);
  
  // 4. Update children (cascade)
  updateChildDates(node);
  
  // 5. Validate and save
  if (validateDates(node)) {
    saveNodeDates(node);
  }
}
```

---

### **5. Cross-Level Dependencies**
**Priority: MEDIUM** | **Effort: 3 days**

#### Requirements:
- Task → Task dependencies
- Task → SubModule dependencies
- SubModule → Module dependencies
- Module → Project dependencies
- Dependency types: Finish-to-Start (FS), Start-to-Start (SS), Finish-to-Finish (FF), Start-to-Finish (SF)
- Visual dependency lines (arrows)
- Dependency lag/lead time
- Circular dependency detection

#### Components to Build:
```typescript
// 5.1 DependencyLine.tsx - SVG arrow connecting bars
interface DependencyLineProps {
  from: HierarchyNode;
  to: HierarchyNode;
  type: DependencyType;
  lag: number; // days
}

enum DependencyType {
  FS = 'finish-to-start',  // Predecessor must finish before successor starts
  SS = 'start-to-start',   // Both must start together
  FF = 'finish-to-finish', // Both must finish together
  SF = 'start-to-finish'   // Successor must finish when predecessor starts
}

// 5.2 DependencyManager.tsx - Manage all dependencies
// 5.3 DependencyValidator.ts - Detect circular dependencies
// 5.4 DependencyDialog.tsx - UI to add/edit dependencies
```

#### Dependency Visualization:
```
Project A         [████████████████]
  Module 1        ├─[████████]
    SubModule 1   │ ├─[████]
      Task 1      │ │ ├─[██]
      Task 2      │ │ └─[██]───┐ (FS dependency)
    SubModule 2   │ └─[████]◄──┘
  Module 2        └─[████]
```

---

### **6. Critical Path Visualization**
**Priority: MEDIUM** | **Effort: 3 days**

#### Requirements:
- Calculate critical path (longest path from start to end)
- Highlight critical path bars in red/orange
- Show total float/slack for non-critical tasks
- Identify critical tasks that delay project completion
- Update critical path when dependencies change

#### Algorithm:
```typescript
// 6.1 CriticalPathCalculator.ts
interface PathNode {
  node: HierarchyNode;
  earliestStart: Date;
  earliestFinish: Date;
  latestStart: Date;
  latestFinish: Date;
  totalFloat: number; // days of slack
  freeFloat: number;
  isCritical: boolean;
}

class CriticalPathCalculator {
  calculate(project: Project): PathNode[] {
    // Forward pass: Calculate earliest start/finish
    const forwardPass = this.calculateForwardPass(project);
    
    // Backward pass: Calculate latest start/finish
    const backwardPass = this.calculateBackwardPass(project, forwardPass);
    
    // Calculate float
    const float = this.calculateFloat(forwardPass, backwardPass);
    
    // Identify critical path (float = 0)
    const criticalPath = float.filter(node => node.totalFloat === 0);
    
    return criticalPath;
  }
  
  private calculateForwardPass(project: Project): Map<string, PathNode> {
    // Traverse from start to end, calculate earliest dates
  }
  
  private calculateBackwardPass(project: Project, forwardPass: Map<string, PathNode>): Map<string, PathNode> {
    // Traverse from end to start, calculate latest dates
  }
}

// 6.2 CriticalPathHighlight.tsx - Visual highlighting
// 6.3 FloatIndicator.tsx - Show slack time
```

#### Visual Design:
```
Critical Path (Red):
Module 1    [████████]  Float: 0 days  🔴
  Task 1    [████]      Float: 0 days  🔴
  Task 2    [████]      Float: 0 days  🔴

Non-Critical (Gray):
Module 2    [████]      Float: 3 days  ⚪
  Task 3    [██]        Float: 3 days  ⚪
```

---

### **7. Milestone Markers**
**Priority: LOW** | **Effort: 2 days**

#### Requirements:
- Add milestones at project/module/submodule levels
- Diamond-shaped markers on timeline
- Milestone title and date
- Milestone dependencies
- Today marker (vertical line)
- Milestone completion status

#### Components to Build:
```typescript
// 7.1 Milestone.tsx
interface MilestoneProps {
  id: string;
  title: string;
  date: Date;
  level: 'project' | 'module' | 'submodule';
  status: 'pending' | 'completed' | 'overdue';
  dependencies: string[];
}

// 7.2 MilestoneMarker.tsx - Diamond SVG marker
// 7.3 TodayMarker.tsx - Vertical line for current date
// 7.4 MilestoneDialog.tsx - Create/edit milestones
```

#### Visual Design:
```
Timeline:
──────────◆──────────────◆────────|────◆────────
          ↑              ↑        ↑    ↑
      Milestone 1    Milestone 2 Today Milestone 3
      (Completed)    (Completed)      (Pending)
```

---

### **8. Export to Image/PDF**
**Priority: LOW** | **Effort: 2 days**

#### Requirements:
- Export Gantt chart as PNG/JPEG
- Export as PDF with multiple pages
- Export as SVG (vector)
- Include full hierarchy or selected levels
- Export with current zoom level
- Add project metadata (name, dates, stats)

#### Libraries:
```bash
npm install html2canvas jspdf svg2pdf
```

#### Components to Build:
```typescript
// 8.1 ExportButton.tsx - Export dialog
interface ExportOptions {
  format: 'png' | 'jpeg' | 'pdf' | 'svg';
  includeHierarchy: 'all' | 'expanded' | 'selected';
  pageOrientation: 'landscape' | 'portrait';
  pageSize: 'A4' | 'A3' | 'Letter';
  includeMetadata: boolean;
}

// 8.2 GanttExporter.ts
class GanttExporter {
  async exportToPNG(ganttElement: HTMLElement, options: ExportOptions): Promise<Blob> {
    const canvas = await html2canvas(ganttElement);
    return canvas.toBlob();
  }
  
  async exportToPDF(ganttElement: HTMLElement, options: ExportOptions): Promise<Blob> {
    const canvas = await html2canvas(ganttElement);
    const pdf = new jsPDF(options.pageOrientation, 'mm', options.pageSize);
    pdf.addImage(canvas, 'PNG', 0, 0);
    return pdf.output('blob');
  }
}

// 8.3 ExportDialog.tsx - UI for export options
```

---

## 📁 File Structure

```
apps/new-project/src/
├── components/
│   └── gantt/
│       ├── GanttChart.tsx                 # Main Gantt container
│       ├── GanttHeader.tsx                # Controls & title
│       ├── GanttTimeline.tsx              # Timeline grid
│       ├── GanttHierarchy.tsx             # Full hierarchy tree
│       ├── GanttRow.tsx                   # Single hierarchy row
│       ├── GanttBar.tsx                   # Base bar component
│       ├── DraggableGanttBar.tsx          # Bar with drag/resize
│       ├── GanttSummaryBar.tsx            # Parent/summary bar
│       ├── GanttTaskBar.tsx               # Leaf task bar
│       ├── DependencyLine.tsx             # SVG dependency arrow
│       ├── DependencyManager.tsx          # Dependency UI
│       ├── CriticalPathHighlight.tsx      # Critical path overlay
│       ├── Milestone.tsx                  # Milestone diamond
│       ├── MilestoneMarker.tsx            # Milestone SVG
│       ├── TodayMarker.tsx                # Today line
│       ├── TimeScaleSelector.tsx          # Time unit dropdown
│       ├── TimeScaleHeader.tsx            # Timeline header with labels
│       ├── SmartZoom.tsx                  # Zoom controls
│       ├── CalendarGrid.tsx               # Calendar overlay
│       ├── LeapYearIndicator.tsx          # Leap year badge
│       ├── MonthBoundaries.tsx            # Month lines
│       ├── ExportButton.tsx               # Export dialog
│       ├── ExportDialog.tsx               # Export options UI
│       └── GanttToolbar.tsx               # Top toolbar
├── utils/
│   └── gantt/
│       ├── CalendarCalculator.ts          # Calendar logic
│       ├── TimeScaleCalculator.ts         # Time scale conversions
│       ├── DurationCalculator.ts          # Duration calculations
│       ├── CriticalPathCalculator.ts      # CPM algorithm
│       ├── DependencyValidator.ts         # Circular detection
│       ├── DragConstraintValidator.ts     # Drag validation
│       ├── GanttExporter.ts               # Export logic
│       └── GanttHelpers.ts                # Utility functions
├── types/
│   └── gantt.ts                           # Gantt-specific types
└── hooks/
    ├── useGanttData.ts                    # Fetch Gantt data
    ├── useTimeScale.ts                    # Time scale state
    ├── useDragAndDrop.ts                  # Drag handlers
    ├── useCriticalPath.ts                 # Critical path calculation
    └── useGanttExport.ts                  # Export functionality
```

---

## 🗓️ Implementation Timeline

### **Week 1: Foundation**
- ✅ Day 1-2: Multi-level hierarchy visualization
- ✅ Day 3-4: Hierarchy expand/collapse logic
- ✅ Day 5: Summary bars & visual design

### **Week 2: Time System**
- ✅ Day 1-2: Time scale system (10 units)
- ✅ Day 3: Auto-scale logic
- ✅ Day 4: Time scale header & grid
- ✅ Day 5: Smart zoom functionality

### **Week 3: Calendar Logic**
- ✅ Day 1-2: Calendar calculator (leap years, months, weeks)
- ✅ Day 3: Working days vs calendar days
- ✅ Day 4: Calendar grid overlay
- ✅ Day 5: Holiday/weekend handling

### **Week 4: Interactivity**
- ✅ Day 1-2: Drag to move bars
- ✅ Day 3-4: Resize handles
- ✅ Day 5: Date constraints & validation

### **Week 5: Dependencies**
- ✅ Day 1-2: Dependency data structure
- ✅ Day 3: Dependency lines (SVG)
- ✅ Day 4: Dependency types (FS, SS, FF, SF)
- ✅ Day 5: Circular dependency detection

### **Week 6: Advanced Features**
- ✅ Day 1-2: Critical path algorithm
- ✅ Day 3: Critical path highlighting
- ✅ Day 4: Milestone markers
- ✅ Day 5: Today marker

### **Week 7: Export & Polish**
- ✅ Day 1-2: Export to PNG/PDF
- ✅ Day 3: Export to SVG
- ✅ Day 4: Export options dialog
- ✅ Day 5: Performance optimization

### **Week 8: Testing & Bug Fixes**
- ✅ Day 1-2: Integration testing
- ✅ Day 3-4: Bug fixes
- ✅ Day 5: Documentation

---

## 🎨 UI/UX Design Guidelines

### **Visual Hierarchy:**
```
Level 0 (Project):    Bold, 20px height, Primary color
Level 1 (Module):     Semi-bold, 16px height, Secondary color  
Level 2 (SubModule):  Medium, 12px height, Tertiary color
Level 3 (Task):       Regular, 10px height, Gray color
```

### **Color Scheme:**
```typescript
const GANTT_COLORS = {
  project: '#3b82f6',       // Blue
  module: '#06b6d4',        // Cyan
  submodule: '#10b981',     // Green
  task: '#64748b',          // Gray
  critical: '#ef4444',      // Red
  milestone: '#f59e0b',     // Amber
  today: '#8b5cf6',         // Purple
  dependency: '#94a3b8',    // Light gray
};
```

### **Interactions:**
- Hover: Brighten bar by 10%
- Click: Show detail tooltip
- Drag: 0.7 opacity + ghost bar
- Resize: Change cursor to ew-resize
- Dependency: Dashed line on hover

---

## 📊 Performance Considerations

### **Optimization Strategies:**
1. **Virtual Scrolling** - Only render visible rows (react-window)
2. **Memoization** - Memoize bar calculations
3. **Debouncing** - Debounce drag/resize updates
4. **Web Workers** - Calculate critical path in worker
5. **SVG Optimization** - Limit dependency lines to visible area
6. **Lazy Loading** - Load hierarchy on demand

### **Performance Targets:**
- Render 1000 tasks: < 100ms
- Drag update: < 16ms (60fps)
- Zoom transition: < 300ms
- Critical path calc: < 500ms
- Export to PDF: < 3s

---

## 🧪 Testing Strategy

### **Unit Tests:**
- CalendarCalculator (leap years, months, weeks)
- TimeScaleCalculator (conversions)
- CriticalPathCalculator (CPM algorithm)
- DependencyValidator (circular detection)

### **Integration Tests:**
- Hierarchy expand/collapse
- Drag and drop bars
- Dependency line rendering
- Export to PDF

### **Manual Tests:**
- Test with large hierarchies (1000+ tasks)
- Test with all time scales
- Test drag constraints
- Test critical path with complex dependencies

---

## 📚 Dependencies to Install

```bash
# Core dependencies
npm install react-draggable
npm install date-fns
npm install recharts

# Export dependencies
npm install html2canvas
npm install jspdf
npm install svg2pdf

# Performance
npm install react-window
npm install react-virtualized-auto-sizer

# Development
npm install @types/react-draggable
npm install @types/html2canvas
npm install @types/jspdf
```

---

## 🚀 Quick Start Checklist

### **Phase 1: Basic Gantt (Week 1-2)**
- [ ] Create GanttChart.tsx main component
- [ ] Build hierarchy tree with expand/collapse
- [ ] Add time scale system (10 units)
- [ ] Render bars with proper positioning
- [ ] Add zoom controls

### **Phase 2: Calendar & Interactions (Week 3-4)**
- [ ] Implement calendar calculator
- [ ] Add calendar grid overlay
- [ ] Make bars draggable
- [ ] Add resize handles
- [ ] Implement date constraints

### **Phase 3: Advanced Features (Week 5-6)**
- [ ] Add dependency lines
- [ ] Calculate critical path
- [ ] Highlight critical path
- [ ] Add milestone markers
- [ ] Add today marker

### **Phase 4: Polish & Export (Week 7-8)**
- [ ] Implement export to PNG/PDF
- [ ] Optimize performance
- [ ] Add animations
- [ ] Write tests
- [ ] Document API

---

## 🎯 Success Criteria

✅ **Functional Requirements:**
- All 4 hierarchy levels display correctly
- All 10 time scales work properly
- Calendar calculations are accurate (leap years, months)
- Drag and resize work with constraints
- Dependencies render correctly
- Critical path calculates accurately
- Export produces high-quality images/PDFs

✅ **Non-Functional Requirements:**
- Render 1000 tasks in < 100ms
- Smooth 60fps drag interactions
- No memory leaks with large hierarchies
- Responsive on mobile (horizontal scroll)
- Accessible (keyboard navigation, ARIA labels)

---

This plan provides a complete roadmap for building a professional Gantt chart. Start with Phase 1 (basic hierarchy and time scales), then progressively add features!
