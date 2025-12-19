# Complete Flow: Login to Gantt Chart View
## Comprehensive Process Map for New Project App

---

## 🔐 PHASE 1: AUTHENTICATION & LOGIN

### 1.1 Application Entry Point
```
Browser → http://localhost:3000/gantt
    ↓
main.tsx renders App component
    ↓
App.tsx wrapped in:
  - <BrowserRouter>
  - <QueryClientProvider>
  - <ThemeProvider>
  - <AuthBoundary>
```

### 1.2 Authentication Check Flow
```typescript
App.tsx:
  ↓
useAuthBoundaryHandlers() from @planetskool/auth
  ├─ Checks localStorage for 'ps_access_token'
  ├─ Checks localStorage for 'ps_current_user'
  └─ Returns authState: { isAuthenticated, isLoading, user, error }

AuthBoundary Component (@planetskool/ui-components):
  ↓
if (authState.isLoading && !authState.isAuthenticated)
  → Show Loading Spinner
  
if (!authState.isAuthenticated && !authState.isLoading)
  → Show LoginScreen / RegisterScreen
  
if (authState.isAuthenticated)
  → Render children (AppContent)
```

### 1.3 Login Process
```typescript
User enters credentials → LoginScreen
  ↓
handleLogin(credentials) → useAuthBoundaryHandlers
  ↓
authService.login(credentials) → @planetskool/auth
  ↓
POST /api/v1/auth/users/login/ → Backend API
  ↓
Response: { access_token, refresh_token, user }
  ↓
Store in localStorage:
  - 'ps_access_token' → JWT token
  - 'ps_refresh_token' → Refresh token
  - 'ps_current_user' → User object
  ↓
authState.isAuthenticated = true
  ↓
AppContent rendered → Route to requested page
```

---

## 🧭 PHASE 2: ROUTING & NAVIGATION

### 2.1 Route Structure (App.tsx)
```typescript
Routes:
  / → DashboardPage
  /my-tasks → MyTasksPage
  /tasks → AllTasksPage
  /projects → ProjectsPage
  /projects/:id → ProjectDetailPage
  /kanban → KanbanPage
  /gantt → GanttPage ✅ TARGET ROUTE
  /timeline → TimelinePage
  /team → TeamPage
  /reports → ReportsPage
  /calendar → CalendarPage
  /files → FilesPage
  /time-tracking → TimeTrackingPage
  /settings → SettingsPage
```

### 2.2 Header Navigation
```typescript
Header Component:
  ├─ Logo (Left)
  ├─ Navigation Links (Center)
  │   ├─ Dashboard
  │   ├─ My Tasks
  │   ├─ All Tasks
  │   ├─ Projects
  │   └─ Gantt ← Click here
  └─ User Menu (Right)
      ├─ Profile
      ├─ Settings
      └─ Logout
```

### 2.3 Navigation to Gantt
```
User clicks "Gantt" in header
  ↓
React Router navigates to /gantt
  ↓
GanttPage component rendered
```

---

## 📊 PHASE 3: PROJECT MANAGEMENT FLOW

### 3.1 Project Creation (ProjectsPage)
```typescript
ProjectsPage.tsx:
  ↓
User clicks "Create Project" button
  ↓
CreateProjectModal opens
  ↓
User fills form:
  - Name: "Website Redesign"
  - Description: "Complete redesign..."
  - Status: "active" | "planning" | "on-hold" | "completed"
  - Due Date: "Dec 30, 2024"
  ↓
handleCreateProject(projectData)
  ↓
Currently: Local state (Mock Data)
  setProjects([...projects, newProject])
  
TODO: API Integration
  POST /api/projects
  Body: { name, description, status, dueDate, ... }
  Response: Project with ID
  ↓
Store in state/cache
  ↓
Display in ProjectCard grid
```

### 3.2 Project Hierarchy Structure
```typescript
Project (Level 0)
  ├─ Module 1 (Level 1)
  │   ├─ Submodule 1.1 (Level 2)
  │   │   ├─ Task 1.1.1 (Level 3)
  │   │   └─ Task 1.1.2 (Level 3)
  │   └─ Submodule 1.2 (Level 2)
  ├─ Module 2 (Level 1)
  │   └─ Submodule 2.1 (Level 2)
  └─ Module 3 (Level 1)

TypeScript Types (types/project.ts):
  Project → contains Module[]
  Module → contains SubModule[]
  SubModule → contains Task[]
  Task → leaf node with assignee, dates, status
```

### 3.3 Task Creation Flow
```typescript
Option 1: From MyTasksPage/AllTasksPage
  User clicks "Create Task" button
    ↓
  CreateTaskModal opens
    ↓
  User fills:
    - Title: "Fix login bug"
    - Description: "..."
    - Status: todo | in-progress | review | done
    - Priority: low | medium | high | critical
    - Assignee: Select team member
    - Due Date: Date picker
    - Start Date: Date picker
    - Estimated Hours: Number
    ↓
  handleCreateTask(taskData)
    ↓
  Currently: localStorage via localStore.ts
    const newTask: Task = {
      id: String(Date.now()),
      subModuleId: task.subModuleId || '0',
      title, description, status, priority,
      assigneeId, dueDate, startDate,
      estimatedHours, actualHours, progress,
      dependencies: [], labels: [],
      attachments: [], comments: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }
    localStore.createTask(newTask)
    ↓
  Update component state
    setTasks([newTask, ...tasks])

Option 2: From ProjectDetailPage (Hierarchy)
  User navigates hierarchy tree
    ↓
  Clicks "Add Task" under SubModule
    ↓
  CreateTaskModal with pre-selected SubModule
    ↓
  Same flow as Option 1, but subModuleId auto-filled
```

---

## 📈 PHASE 4: GANTT CHART VIEW

### 4.1 Gantt Page Architecture
```typescript
GanttPage.tsx:
  <GanttProvider>         ← Context API wrapper
    <GanttPageContent />  ← Main content
  </GanttProvider>

GanttPageContent:
  <Box>
    <GanttGrid />         ← Main grid component
    <Timeline />          ← Footer timeline
  </Box>
```

### 4.2 GanttContext - State Management
```typescript
GanttContext.tsx:
  
State:
  - scrollTop: number (vertical scroll position)
  - timelineScrollLeft: number (horizontal scroll position)
  - cellWidth: number (timeline cell width 40-357px)
  - tasks: GanttTask[] (all 55 tasks)
  - visibleTasks: GanttTask[] (after collapse filtering)
  - collapsed: Set<string> (collapsed task IDs)

Methods:
  - setScrollTop(value) → Update vertical scroll
  - setTimelineScrollLeft(value) → Update horizontal scroll
  - setCellWidth(value) → Update from timeline zoom
  - toggleCollapse(taskId) → Collapse/expand hierarchy
  - setVisibleTasks(tasks) → Update visible tasks

Computed:
  - visibleRowCount: visibleTasks.length
```

### 4.3 GanttGrid Component Structure
```typescript
GanttGrid.tsx:
  <Box position="fixed" between header and timeline>
    
    {/* Left Sidebar - Task Labels */}
    <GanttSidebar 
      rowHeight={60}
      width={280}
      onTaskClick={handleTaskClick}
    />
    
    {/* Grid Lines - Vertical & Horizontal */}
    <TimelineGrid 
      contentHeight={calculatedHeight}
      onVerticalScroll={handleVerticalScroll}
    />
    
    {/* Task Bars Layer - Colored bars */}
    <TaskBarsLayer 
      contentHeight={calculatedHeight}
    />
    
    {/* Visual Elements */}
    <Box className="top-line" />       {/* Black line at top */}
    <Box className="center-marker" />  {/* Red center line */}
  </Box>
```

### 4.4 Data Flow in Gantt View
```typescript
1. Initial Load:
   GanttProvider initializes with DEFAULT_TASKS (55 tasks)
     ↓
   Tasks stored in context:
     - tasks: All 55 tasks (immutable)
     - visibleTasks: All 55 tasks initially
     - collapsed: Empty Set
   
2. Sidebar Rendering:
   GanttSidebar.tsx:
     ↓
   useGantt() → Get { visibleTasks, collapsed, toggleCollapse }
     ↓
   Map over visibleTasks → Render rows:
     - Row height: 60px fixed
     - Left padding: level × 20px (indentation)
     - Colors: project(blue), module(purple), submodule(pink), task(gray)
     - Expand/collapse icons for parent items
     - Hover effects
     ↓
   On click:
     if (hasChildren) → toggleCollapse(task.id)
     else → onTaskClick?.(task.id)

3. Collapse/Expand Logic:
   User clicks on "Project Alpha" (id: '1')
     ↓
   toggleCollapse('1') in context
     ↓
   collapsed Set updated: Set(['1'])
     ↓
   GanttSidebar recalculates visible tasks:
     - Check each task's ancestor path
     - Hide if any ancestor in collapsed Set
     - Update visibleTasks array
     ↓
   setVisibleTasks(filtered)
     ↓
   GanttGrid re-renders with fewer rows
     ↓
   TimelineGrid updates rowCount
     ↓
   Grid height adjusts dynamically

4. Timeline Synchronization:
   Timeline.tsx (footer component):
     ↓
   User scrolls timeline horizontally
     ↓
   Timeline detects scroll change
     ↓
   onTopRowScrollChange(scrollLeft, topRowId, cellWidth)
     ↓
   GanttPageContent receives callback
     ↓
   setTimelineScrollLeft(scrollLeft) in context
   setCellWidth(cellWidth) in context
     ↓
   TimelineGrid receives updated values:
     - transform: translateX(-scrollLeft)
     - cellWidth: updated for spacing
     ↓
   Grid lines scroll horizontally

5. Vertical Scroll Synchronization:
   TimelineGrid.tsx:
     ↓
   User scrolls grid vertically
     ↓
   onVerticalScroll(newScrollTop) callback
     ↓
   GanttGrid receives callback
     ↓
   setScrollTop(newScrollTop) in context
     ↓
   GanttSidebar receives updated scrollTop
     ↓
   Apply transform: translateY(-scrollTop)
     ↓
   Sidebar scrolls in sync with grid
```

### 4.5 Task Bars Rendering
```typescript
TaskBarsLayer.tsx:
  ↓
useGantt() → Get { visibleTasks, cellWidth, timelineScrollLeft, scrollTop }
  ↓
Map over visibleTasks with dates:
  ↓
For each task:
  TaskBar.tsx:
    ↓
  Calculate position:
    baseDate = 2025-01-01
    daysSinceBase = (startDate - baseDate) / (1000*60*60*24)
    leftPosition = daysSinceBase × cellWidth
    
  Calculate width:
    durationDays = (endDate - startDate) / (1000*60*60*24) + 1
    barWidth = durationDays × cellWidth
    
  Calculate vertical position:
    top = rowIndex × 60 + (60 × 0.2)  // 20% from top
    height = 60 × 0.6                  // 60% of row height
    
  Color coding:
    project → blue (#3b82f6)
    module → purple (#9333ea)
    submodule → pink (#ec4899)
    task → green (#10b981)
    
  Render Box with:
    - Position: absolute
    - Left: leftPosition
    - Top: top
    - Width: barWidth
    - Height: height
    - Background: taskColor
    - Border radius: 4px
    - zIndex: 1260
    - Tooltip: Name, dates, duration
    - Hover effects: lift, brighten, shadow
    
  Apply scroll transforms:
    transform: translate3d(-timelineScrollLeft, -scrollTop, 0)
```

### 4.6 Timeline Footer Component
```typescript
Timeline.tsx:
  
Structure:
  <Box className="gantt-timeline">
    <TimelineHeader />        {/* Zoom controls, scale selector */}
    <FooterTimeLine           {/* Main timeline with cells */}
      onTopRowScrollChange={callback}
    />
  </Box>

FooterTimeLine:
  - Renders time cells (seconds → centuries scale)
  - Multiple rows for different time units
  - Horizontal scrolling
  - Reports scroll changes via callback
  - Calculates cellWidth based on zoom level
  
Timeline Scales:
  - Seconds (0.1x)
  - Minutes (0.5x)
  - Hours (1x)
  - Dates (2x) ← Default
  - Weeks (4x)
  - Months (8x)
  - Years (16x)
  - Decades (32x)
  - Centuries (64x)
  
Cell Width Calculation:
  baseCellWidth = 60px
  actualCellWidth = baseCellWidth × scaleMultiplier
  Example: Dates scale → 60 × 2 = 120px per day
```

---

## 🔄 PHASE 5: DATA PERSISTENCE & API INTEGRATION

### 5.1 Current Data Storage (Mock/Local)
```typescript
localStore.ts:
  - Uses localStorage for persistence
  - Methods:
    * createProject(project: Project) → Save to localStorage
    * getProjects() → Read from localStorage
    * updateProject(id, updates) → Update in localStorage
    * deleteProject(id) → Remove from localStorage
    * createTask(task: Task) → Save task
    * getTasks() → Read tasks
    * updateTask(id, updates) → Update task
    * deleteTask(id) → Remove task

Limitations:
  - No server sync
  - No multi-user support
  - No real-time updates
  - Limited to browser storage
```

### 5.2 Future API Integration Plan
```typescript
API Endpoints (To Be Implemented):

Projects:
  GET    /api/projects              → List all projects
  POST   /api/projects              → Create project
  GET    /api/projects/:id          → Get project details
  PUT    /api/projects/:id          → Update project
  DELETE /api/projects/:id          → Delete project
  GET    /api/projects/:id/tree     → Get hierarchy tree

Modules:
  GET    /api/projects/:projectId/modules
  POST   /api/projects/:projectId/modules
  GET    /api/modules/:id
  PUT    /api/modules/:id
  DELETE /api/modules/:id

SubModules:
  GET    /api/modules/:moduleId/submodules
  POST   /api/modules/:moduleId/submodules
  GET    /api/submodules/:id
  PUT    /api/submodules/:id
  DELETE /api/submodules/:id

Tasks:
  GET    /api/submodules/:subModuleId/tasks
  POST   /api/submodules/:subModuleId/tasks
  GET    /api/tasks/:id
  PUT    /api/tasks/:id
  DELETE /api/tasks/:id
  PATCH  /api/tasks/:id/status
  
Gantt Data:
  GET    /api/gantt/tasks           → Get all tasks for Gantt
  PUT    /api/gantt/tasks/:id       → Update task dates/position
  POST   /api/gantt/tasks/:id/move  → Move task in timeline

React Query Integration:
  useProjects() → Fetch projects list
  useProject(id) → Fetch single project
  useCreateProject() → Mutation for create
  useUpdateProject() → Mutation for update
  useDeleteProject() → Mutation for delete
  
  useTasks(projectId) → Fetch tasks
  useCreateTask() → Create task
  useUpdateTask() → Update task
```

### 5.3 Authentication Token Flow
```typescript
Every API Request:
  ApiClient (@planetskool/network)
    ↓
  Read token from localStorage:
    const token = localStorage.getItem('ps_access_token')
    ↓
  Add to request headers:
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
    ↓
  Send request to backend
    ↓
  If 401 Unauthorized:
    - Try refresh token
    - If refresh fails → logout user
    - Redirect to login screen
```

---

## 🎨 PHASE 6: UI COMPONENT HIERARCHY

### 6.1 Component Tree
```
App
└─ AuthBoundary (@planetskool/ui-components)
   ├─ LoginScreen (if not authenticated)
   └─ AppContent (if authenticated)
      ├─ Header (navigation, user menu)
      └─ Container (main content)
         └─ Routes
            └─ GanttPage
               └─ GanttProvider (Context)
                  └─ GanttPageContent
                     ├─ GanttGrid
                     │  ├─ GanttSidebar (left panel)
                     │  │  └─ Task rows (55 items)
                     │  ├─ TimelineGrid (grid lines)
                     │  │  ├─ Vertical lines (420)
                     │  │  └─ Horizontal lines (dynamic)
                     │  ├─ TaskBarsLayer (task bars)
                     │  │  └─ TaskBar × visibleTasks
                     │  └─ Visual markers
                     │     ├─ TopLine (black)
                     │     └─ CenterMarker (red)
                     └─ Timeline (footer)
                        ├─ TimelineHeader
                        │  ├─ Zoom controls
                        │  └─ Scale selector
                        └─ FooterTimeLine
                           └─ Time cells (scrollable)
```

### 6.2 Component Communication
```typescript
Parent → Child (Props):
  GanttGrid → GanttSidebar: { rowHeight, width, onTaskClick }
  GanttGrid → TimelineGrid: { contentHeight, onVerticalScroll }
  GanttGrid → TaskBarsLayer: { contentHeight }
  GanttPageContent → Timeline: { onTopRowScrollChange }

Child → Parent (Callbacks):
  TimelineGrid → GanttGrid: onVerticalScroll(scrollTop)
  Timeline → GanttPageContent: onTopRowScrollChange(scrollLeft, cellWidth)

Sibling Communication (via Context):
  GanttSidebar ↔ TimelineGrid: scrollTop
  TimelineGrid ↔ TaskBarsLayer: scrollTop, timelineScrollLeft
  Timeline → All Components: cellWidth, timelineScrollLeft
```

---

## 🔧 PHASE 7: KEY FEATURES & INTERACTIONS

### 7.1 Collapse/Expand Hierarchy
```
User Action:
  Click on "Project Alpha" row
    ↓
GanttSidebar detects click
    ↓
Check if task has children:
  if (type === 'project' || type === 'module' || type === 'submodule')
    ↓
  toggleCollapse(task.id) → Context
    ↓
  Context updates collapsed Set:
    - If ID exists → Remove (expand)
    - If ID doesn't exist → Add (collapse)
    ↓
  All consumers receive updated collapsed Set
    ↓
  GanttSidebar recalculates visible tasks:
    Filter out children of collapsed items
    ↓
  Update visibleTasks in context
    ↓
  Components re-render:
    - Sidebar: Fewer rows
    - TimelineGrid: Fewer horizontal lines
    - TaskBarsLayer: Fewer task bars
    - Grid height: Dynamically adjusted
```

### 7.2 Horizontal Scroll Sync
```
User Action:
  Scroll Timeline horizontally
    ↓
FooterTimeLine detects scroll
    ↓
Get current scroll position: scrollLeft
    ↓
Calculate cell width from scale
    ↓
Emit callback: onTopRowScrollChange(scrollLeft, topRowId, cellWidth)
    ↓
GanttPageContent receives callback
    ↓
Update context:
  setTimelineScrollLeft(scrollLeft)
  setCellWidth(cellWidth)
    ↓
TimelineGrid receives updates via useGantt()
    ↓
Apply CSS transform:
  transform: translateX(-scrollLeft)
    ↓
Grid scrolls in sync with timeline
    ↓
TaskBarsLayer also receives scrollLeft
    ↓
Task bars scroll in sync
```

### 7.3 Vertical Scroll Sync
```
User Action:
  Scroll TimelineGrid vertically
    ↓
Grid container onScroll event
    ↓
Get scrollTop value
    ↓
Call onVerticalScroll(scrollTop) callback
    ↓
GanttGrid receives callback
    ↓
Update context:
  setScrollTop(scrollTop)
    ↓
GanttSidebar receives update via useGantt()
    ↓
Apply CSS transform:
  transform: translateY(-scrollTop)
    ↓
Sidebar scrolls in sync with grid
    ↓
TaskBarsLayer also receives scrollTop
    ↓
Task bars scroll vertically in sync
```

### 7.4 Task Bar Interaction (Future)
```
User Action:
  Click on task bar
    ↓
TaskBar onClick handler
    ↓
Open TaskDetailModal:
  - Display full task information
  - Show assignee, dates, description
  - Comments section
  - Attachments
  - Edit button
    ↓
User edits task:
  Update dates, assignee, status, etc.
    ↓
Save changes:
  PUT /api/tasks/:id
    ↓
Update local state
    ↓
Task bar re-renders with new data

Drag to Move (Future):
  User drags task bar left/right
    ↓
  Calculate new start date from position
    ↓
  Show preview during drag
    ↓
  On drop:
    Calculate date from pixel position
    Update task dates
    Save to API
    
Drag to Resize (Future):
  User drags edge of task bar
    ↓
  Calculate new duration
    ↓
  Show preview during drag
    ↓
  On drop:
    Update start/end date
    Save to API
```

---

## 📦 PHASE 8: PACKAGE DEPENDENCIES

### 8.1 Core Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^7.0.1",
  "@tanstack/react-query": "^4.35.3",
  "@mui/material": "^5.14.10",
  "@emotion/react": "^11.11.1",
  "@emotion/styled": "^11.11.0"
}
```

### 8.2 Workspace Packages
```typescript
@planetskool/auth:
  - useAuthBoundaryHandlers()
  - createAuthService()
  - Token management
  - Login/register/logout

@planetskool/ui-components:
  - AuthBoundary
  - LoginScreen
  - RegisterScreen
  - Header (AppHeader)

@planetskool/theme:
  - theme (MUI theme)
  - BACKGROUND_GRADIENTS
  - Color palette
  - Typography

@planetskool/network:
  - ApiClient
  - HTTP methods
  - Token injection
  - Error handling

@planetskool/types:
  - Shared TypeScript types
  - User, Project, Task interfaces
```

---

## 🎯 COMPLETE USER JOURNEY SUMMARY

### Step-by-Step: Login → Gantt Chart

1. **User opens browser**: `http://localhost:3000/gantt`

2. **App initializes**: 
   - React app mounts
   - Auth check starts
   - No token found → Not authenticated

3. **Login screen appears**:
   - User enters email/password
   - Clicks "Login"

4. **Authentication**:
   - POST to `/api/v1/auth/users/login/`
   - Receives JWT token
   - Stores in localStorage
   - Updates auth state

5. **App content loads**:
   - Header appears
   - Routes activated
   - Navigate to `/gantt`

6. **Gantt page renders**:
   - GanttProvider initializes with 55 tasks
   - GanttGrid calculates layout
   - GanttSidebar renders task hierarchy
   - TimelineGrid draws grid lines
   - TaskBarsLayer renders colored bars (13 with dates)
   - Timeline renders at bottom

7. **User interacts**:
   - Clicks "Project Alpha" → Collapses children
   - Scrolls timeline → Grid scrolls horizontally
   - Scrolls grid → Sidebar scrolls vertically
   - Hovers over task bar → Sees tooltip

8. **Data flow**:
   - All scroll positions → Context
   - Context → All consumers
   - Components re-render in sync
   - GPU-accelerated transforms

9. **Future interactions**:
   - Click task bar → Edit modal
   - Drag task bar → Update dates
   - Create new project → Add to hierarchy
   - Save changes → API calls → Database

---

## 🔍 KEY TECHNICAL CONCEPTS

### Context API Usage
- Eliminates prop drilling
- Centralized state for Gantt components
- Efficient updates via React hooks
- Single source of truth

### Transform-Based Scrolling
- CSS `transform: translate3d(x, y, 0)`
- GPU-accelerated (better performance)
- Smooth 60fps scrolling
- No layout recalculation

### MutationObserver Pattern
- Watches DOM changes for height calculation
- Adjusts grid height dynamically
- Responds to header/timeline size changes
- Currently observes entire document.body (performance concern)

### React Query Integration (Future)
- Caching layer for API responses
- Automatic refetching
- Optimistic updates
- Background synchronization

### Hierarchical Data Structure
- 4-level hierarchy: Project → Module → SubModule → Task
- Parent-child relationships
- Collapse/expand logic
- Inherited date constraints

---

## 🚀 NEXT STEPS FOR DEVELOPMENT

### Immediate Priorities:
1. ✅ Task bar horizontal scroll (COMPLETED)
2. 🔄 Add dates to remaining 42 tasks
3. 🔄 Implement drag-to-move functionality
4. 🔄 Implement drag-to-resize functionality
5. 🔄 Create TaskDetailModal

### API Integration:
1. Replace mock data with real API calls
2. Implement React Query hooks
3. Add loading states
4. Add error handling
5. Add optimistic updates

### Performance Optimization:
1. Fix MutationObserver scope (target specific elements)
2. Add debouncing to scroll handlers
3. Implement virtual scrolling for large datasets
4. Optimize re-render triggers
5. Add memoization where needed

### Feature Enhancements:
1. Task dependencies visualization
2. Critical path highlighting
3. Resource allocation view
4. Progress tracking
5. Milestone markers
6. Export to PDF/Excel
7. Print view
8. Zoom levels (more granular)
9. Multi-select tasks
10. Bulk operations

---

## 📚 FILE REFERENCE MAP

### Core Application Files:
- `src/main.tsx` - Entry point
- `src/App.tsx` - Root component with auth
- `src/types/project.ts` - TypeScript types
- `src/styles/global.css` - Global scrollbar hiding

### Gantt Components:
- `src/pages/GanttPage.tsx` - Page wrapper with provider
- `src/components/gantt/GanttGrid.tsx` - Main grid container
- `src/components/gantt/GanttSidebar.tsx` - Left task labels (280px)
- `src/components/gantt/TimelineGrid.tsx` - Grid lines layer
- `src/components/gantt/TaskBar.tsx` - Individual task bar
- `src/components/gantt/TaskBarsLayer.tsx` - Task bars container
- `src/context/GanttContext.tsx` - Centralized state

### Timeline Components:
- `src/components/timeline/Timeline.tsx` - Footer timeline
- `src/components/timeline/TimelineHeader.tsx` - Zoom controls
- `src/components/timeline/FooterTimeLine.tsx` - Time cells

### Project Management:
- `src/pages/ProjectsPage.tsx` - Projects list
- `src/pages/ProjectDetailPage.tsx` - Single project view
- `src/pages/MyTasksPage.tsx` - User's tasks
- `src/pages/AllTasksPage.tsx` - All tasks list
- `src/components/modals/CreateProjectModal.tsx`
- `src/components/modals/CreateTaskModal.tsx`
- `src/components/modals/EditTaskModal.tsx`

### Data & Services:
- `src/services/localStore.ts` - localStorage persistence
- `packages/auth/src/authService.ts` - Authentication
- `packages/network/src/index.ts` - API client

### Documentation:
- `GANTT_IMPLEMENTATION_CHECKLIST.md` - Feature checklist
- `PROJECT_MANAGEMENT_PLAN.md` - Overall plan
- `INTEGRATION_MAP.md` - Integration details
- `COMPLETE_FLOW_DIAGRAM.md` - This file

---

## 🎓 LEARNING RESOURCES

### For Understanding the Codebase:
1. Start with `App.tsx` - See authentication flow
2. Read `GanttPage.tsx` - Understand context provider
3. Study `GanttContext.tsx` - Learn state management
4. Explore `GanttGrid.tsx` - See component composition
5. Check `TaskBar.tsx` - Understand date calculations

### For API Integration:
1. Review `@planetskool/network` package
2. Study React Query documentation
3. Check backend API documentation
4. Review authentication token flow

### For Performance:
1. React DevTools Profiler
2. Chrome Performance tab
3. GPU rendering analysis
4. Memory leak detection

---

**Document Version**: 1.0  
**Last Updated**: December 19, 2025  
**Author**: GitHub Copilot  
**Status**: Complete and Ready for Reference
