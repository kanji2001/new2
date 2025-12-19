# Core User Flows Implementation Plan

## 🎯 Focus: Core Flows Only (No Advanced Features)

Based on PROJECT_MANAGEMENT_PLAN.md and USER_FLOW_AFTER_LOGIN.md, implementing **8 critical core flows** to make the project management system fully functional.

---

## 📋 Core Flows Priority List

### **Phase 1: Task Management (Week 1)**

#### **1. My Tasks Page** ⭐ **HIGHEST PRIORITY**
**Route:** `/my-tasks`  
**Purpose:** Personal task dashboard - most used feature daily

**Components to Build:**
```typescript
// Pages
- src/pages/MyTasksPage.tsx

// Components
- src/components/tasks/TaskCheckbox.tsx      // Checkbox to mark complete
- src/components/tasks/TaskListItem.tsx      // Task in list view
- src/components/tasks/TaskPriority.tsx      // Priority badge
- src/components/tasks/TaskDueDate.tsx       // Due date with icon
- src/components/tasks/TaskAssignee.tsx      // Assignee avatar

// Features
- Today section (tasks due today)
- Upcoming section (tasks due this week)
- Overdue section (past due date)
- Completed section (done tasks)
- Filter by priority, project
- Mark complete functionality
- Quick reschedule
```

**User Flow:**
```
Dashboard → Click "My Tasks" button → /my-tasks
  → See 4 sections: Today / Upcoming / Overdue / Completed
  → Each task shows: Title, Project, Priority, Due Date, Assignee
  → Click checkbox → Task marks complete → Moves to Completed section
  → Click task → Open Task Detail Modal
  → Filter by priority or project
  → Search tasks
```

---

#### **2. Create Task Modal** ⭐ **CRITICAL**
**Component:** `CreateTaskModal.tsx`  
**Purpose:** Create tasks within hierarchy

**Form Fields:**
```typescript
interface TaskFormData {
  title: string;              // Required
  description: string;        // Optional
  subModuleId: string;        // Required - parent sub-module
  status: TaskStatus;         // Default: 'todo'
  priority: TaskPriority;     // Default: 'medium'
  assigneeId: string;         // Required
  dueDate: Date;             // Optional
  startDate: Date;           // Optional
  estimatedHours: number;    // Optional
  tags: string[];            // Optional
}
```

**Integration Points:**
- Button in ProjectDetailPage → Modules Tab
- Button in SubModule cards
- Button in KanbanPage
- Button in My Tasks Page

**User Flow:**
```
ProjectDetailPage → Modules Tab → Expand SubModule
  → Click "Add Task" button
  → CreateTaskModal opens
  → Fill form (Title, Description, Assignee, Due Date, Priority)
  → Click "Create Task"
  → Task appears in SubModule
  → Task appears in Kanban Board
  → Task appears in My Tasks (if assigned to me)
```

---

#### **3. All Tasks Page** 
**Route:** `/tasks`  
**Purpose:** View all tasks across all projects

**Features:**
- View all tasks in organization
- Filter by: Project, Status, Priority, Assignee, Due Date
- Sort by: Due Date, Priority, Created Date, Status
- Bulk actions: Mark Complete, Change Status, Change Priority
- Quick view panel (side drawer)
- Export to CSV

**User Flow:**
```
Header Navigation → Tasks
  → See all tasks in table/list view
  → Filter: "Show only my tasks"
  → Filter: "Status = In Progress"
  → Filter: "Priority = High"
  → Select multiple tasks → Bulk mark complete
  → Click task → Quick view panel opens
```

---

### **Phase 2: Hierarchy Management (Week 2)**

#### **4. Create Module Modal** ⭐ **CRITICAL**
**Component:** `CreateModuleModal.tsx`

**Form Fields:**
```typescript
interface ModuleFormData {
  name: string;              // Required
  description: string;       // Optional
  projectId: string;         // Required - parent project
  status: ModuleStatus;      // Default: 'not-started'
  startDate: Date;          // Optional
  endDate: Date;            // Optional
  leadId: string;           // Optional - module lead
  dependencies: string[];    // Optional - other module IDs
}
```

**User Flow:**
```
ProjectDetailPage → Modules Tab
  → Click "Add Module" button
  → CreateModuleModal opens
  → Fill form (Name, Description, Lead, Dates)
  → Click "Create"
  → Module appears in list
  → Can now add SubModules to this Module
```

---

#### **5. Create SubModule Modal** ⭐ **CRITICAL**
**Component:** `CreateSubModuleModal.tsx`

**Form Fields:**
```typescript
interface SubModuleFormData {
  name: string;              // Required
  description: string;       // Optional
  moduleId: string;          // Required - parent module
  status: SubModuleStatus;   // Default: 'not-started'
  startDate: Date;          // Optional
  endDate: Date;            // Optional
  assigneeId: string;       // Optional
  dependencies: string[];    // Optional
}
```

**User Flow:**
```
ProjectDetailPage → Modules Tab → Expand Module
  → Click "Add SubModule" button
  → CreateSubModuleModal opens
  → Fill form (Name, Description, Assignee, Dates)
  → Click "Create"
  → SubModule appears under Module
  → Can now add Tasks to this SubModule
```

---

#### **6. Hierarchy Navigation & Expand/Collapse**
**Components:**
- `HierarchyBreadcrumb.tsx` - Project > Module > SubModule navigation
- `ExpandableCard.tsx` - Generic expandable container
- `HierarchyTree.tsx` - Tree view of entire hierarchy

**Features:**
- Click module → Expand to show submodules
- Click submodule → Expand to show tasks
- Breadcrumb navigation: Project > Module > SubModule > Task
- Collapse all / Expand all buttons
- Tree view for visual hierarchy

**User Flow:**
```
ProjectDetailPage → Modules Tab
  → See collapsed modules list
  → Click module → Expands to show submodules
  → Click submodule → Expands to show tasks
  → Breadcrumb shows: Website Redesign > Frontend Module > UI Components
  → Click breadcrumb level → Navigate to that level
```

---

### **Phase 3: Progress & Integration (Week 3)**

#### **7. Progress Calculation System** ⭐ **CRITICAL**
**File:** `src/utils/progressCalculator.ts`

**Algorithm:**
```typescript
// Bottom-up rollup
function calculateTaskProgress(task: Task): number {
  if (task.progress !== undefined) return task.progress;
  
  // Status-based fallback
  const statusProgress = {
    'todo': 0,
    'in-progress': 50,
    'review': 75,
    'done': 100
  };
  
  return statusProgress[task.status];
}

function calculateSubModuleProgress(subModule: SubModule): number {
  if (subModule.tasks.length === 0) return 0;
  
  const totalProgress = subModule.tasks.reduce((sum, task) => 
    sum + calculateTaskProgress(task), 0
  );
  
  return Math.round(totalProgress / subModule.tasks.length);
}

function calculateModuleProgress(module: Module): number {
  if (module.subModules.length === 0) return 0;
  
  const totalProgress = module.subModules.reduce((sum, subModule) => 
    sum + calculateSubModuleProgress(subModule), 0
  );
  
  return Math.round(totalProgress / module.subModules.length);
}

function calculateProjectProgress(project: Project): number {
  if (project.modules.length === 0) return 0;
  
  const totalProgress = project.modules.reduce((sum, module) => 
    sum + calculateModuleProgress(module), 0
  );
  
  return Math.round(totalProgress / project.modules.length);
}
```

**Integration:**
- Auto-calculate on task status change
- Update all parent levels
- Real-time progress bar updates
- Color-coded indicators:
  - 0-25%: Red (At Risk)
  - 26-50%: Orange (Behind)
  - 51-75%: Yellow (On Track)
  - 76-100%: Green (Good/Complete)

---

#### **8. Complete CreateProjectModal** 
**File:** `src/components/modals/CreateProjectModal.tsx`

**Fixes Needed:**
1. ✅ Form validation (required fields)
2. ✅ Tags input with dynamic Add button
3. ✅ API integration (create project endpoint)
4. ✅ Error handling
5. ✅ Success redirect to new project
6. ✅ FAB button opens modal (not navigate)

**User Flow:**
```
Dashboard → Click FAB (+) → CreateProjectModal opens
  → Fill: Name, Description, Due Date, Status
  → Add tags: "Website", "Frontend", "Priority"
  → Click "Create Project"
  → API call → Success
  → Navigate to new project detail page
  → Dashboard updates with new project
```

---

### **Phase 4: Activity & Time (Week 4)**

#### **9. Activity Feed**
**Components:**
- `src/components/activity/ActivityItem.tsx`
- `src/components/activity/ActivityList.tsx`
- `src/components/activity/ActivityFilter.tsx`

**Features:**
- Dashboard shows recent 5 activities
- ProjectDetailPage → Activity Tab shows project activities
- Activity types:
  - Project created
  - Module created
  - Task completed
  - Team member added
  - Comment added
  - File uploaded
- Real-time updates (future: WebSocket)
- Filter by user, date, type

**User Flow:**
```
Dashboard → Team Activity section
  → "John Doe created Website Redesign" - 2 min ago
  → "Jane Smith completed Design Module" - 15 min ago
  → Click activity → Navigate to related item

ProjectDetailPage → Activity Tab
  → See all activities for this project
  → Filter by team member
  → Filter by date range
  → Export activity log
```

---

#### **10. Time Tracking Page**
**Route:** `/projects/:id/time`  
**Components:**
- `src/components/time-tracking/Timer.tsx`
- `src/components/time-tracking/TimeEntry.tsx`
- `src/components/time-tracking/TimeEntryForm.tsx`
- `src/components/time-tracking/TimeList.tsx`

**Features:**
- Start/Stop timer on tasks
- Manual time entry
- Billable/non-billable toggle
- Daily/Weekly/Monthly summary
- Export timesheet
- Time aggregation (rollup from tasks)

**User Flow:**
```
Task Detail → Click "Start Timer"
  → Timer runs (shows in corner)
  → User works on task
  → Click "Stop Timer"
  → Time entry created: 2h 15m (billable)
  → Task actualHours updated
  → View in TimeTrackingPage → See all time entries
  → Export timesheet for billing
```

---

### **Phase 5: Files & Polish (Week 5)**

#### **11. Complete Files Page**
**Route:** `/projects/:id/files`

**Features to Add:**
- File upload (drag-and-drop)
- File preview
- Download files
- Delete files
- Folder structure
- File versioning
- Integration with @planetskool/drive

**User Flow:**
```
ProjectDetailPage → Files Tab
  → Click "Upload" button → File picker
  → OR drag files onto page
  → Files upload with progress bar
  → Files appear in grid
  → Click file → Preview modal
  → Download/Delete buttons
  → Organize in folders
```

---

#### **12. Complete Calendar View**
**Route:** `/calendar`

**Features to Add:**
- Full calendar grid (Month/Week/Day views)
- Task events on calendar
- Color-coded by project/priority
- Click date → Create task
- Drag task → Reschedule
- Recurring tasks display
- Upcoming deadlines highlighted

**User Flow:**
```
Header → Calendar
  → See Month view with all tasks
  → Tasks shown on due dates
  → Color: Blue=Normal, Orange=Medium, Red=High
  → Click empty date → Create new task
  → Drag task to different date → Reschedule
  → Switch to Week view → See time slots
  → Switch to Day view → See hourly schedule
```

---

## 📁 File Structure for Core Flows

```
src/
├── pages/
│   ├── MyTasksPage.tsx                    # Priority 1
│   ├── TasksPage.tsx                      # Priority 3
│   └── TimeTrackingPage.tsx               # Priority 10
│
├── components/
│   ├── modals/
│   │   ├── CreateProjectModal.tsx         # Fix (Priority 8)
│   │   ├── CreateModuleModal.tsx          # Priority 4
│   │   ├── CreateSubModuleModal.tsx       # Priority 5
│   │   ├── CreateTaskModal.tsx            # Priority 2
│   │   └── TaskDetailModal.tsx            # With Priority 2
│   │
│   ├── tasks/
│   │   ├── TaskCheckbox.tsx               # Priority 1
│   │   ├── TaskListItem.tsx               # Priority 1
│   │   ├── TaskPriority.tsx               # Priority 1
│   │   ├── TaskDueDate.tsx                # Priority 1
│   │   ├── TaskAssignee.tsx               # Priority 1
│   │   ├── TaskQuickActions.tsx           # Priority 1
│   │   └── TaskFilters.tsx                # Priority 3
│   │
│   ├── hierarchy/
│   │   ├── HierarchyBreadcrumb.tsx        # Priority 6
│   │   ├── ExpandableCard.tsx             # Priority 6
│   │   └── HierarchyTree.tsx              # Priority 6
│   │
│   ├── activity/
│   │   ├── ActivityItem.tsx               # Priority 9
│   │   ├── ActivityList.tsx               # Priority 9
│   │   └── ActivityFilter.tsx             # Priority 9
│   │
│   ├── time-tracking/
│   │   ├── Timer.tsx                      # Priority 10
│   │   ├── TimeEntry.tsx                  # Priority 10
│   │   ├── TimeEntryForm.tsx              # Priority 10
│   │   └── TimeList.tsx                   # Priority 10
│   │
│   └── files/
│       ├── FileUploader.tsx               # Priority 11
│       ├── FilePreview.tsx                # Priority 11
│       └── FileActions.tsx                # Priority 11
│
├── utils/
│   ├── progressCalculator.ts              # Priority 7
│   ├── dateUtils.ts                       # For date handling
│   └── validators.ts                      # Form validation
│
└── hooks/
    ├── useTasks.ts                        # Fetch tasks
    ├── useModules.ts                      # Fetch modules
    ├── useProgress.ts                     # Progress calculation
    └── useActivity.ts                     # Activity feed
```

---

## 🎯 Implementation Order

### **Week 1: Task Management**
**Days 1-2:** My Tasks Page + Task components  
**Days 3-4:** CreateTaskModal + integration  
**Day 5:** All Tasks Page

### **Week 2: Hierarchy**
**Days 1-2:** CreateModuleModal  
**Days 3-4:** CreateSubModuleModal  
**Day 5:** Hierarchy navigation

### **Week 3: Progress & Projects**
**Days 1-2:** Progress calculation system  
**Days 3-4:** Fix CreateProjectModal  
**Day 5:** Integration testing

### **Week 4: Activity & Time**
**Days 1-3:** Activity feed  
**Days 4-5:** Time tracking

### **Week 5: Files & Calendar**
**Days 1-3:** Complete Files page  
**Days 4-5:** Calendar view

---

## ✅ Success Criteria

By end of Week 5, all core flows should work:

✅ **User can:**
1. Create projects with tags
2. Create modules within projects
3. Create submodules within modules
4. Create tasks within submodules
5. View all their tasks in My Tasks page
6. Mark tasks complete
7. See automatic progress calculation (task → submodule → module → project)
8. View all tasks across projects
9. See team activity feed
10. Track time on tasks
11. Upload and view files
12. See tasks on calendar

✅ **System can:**
1. Calculate progress automatically
2. Update progress in real-time
3. Show activity feed
4. Track time entries
5. Store files
6. Display tasks on calendar

---

## 🚫 Out of Scope (Advanced Features - Not Implementing Now)

❌ Risk Management  
❌ Cost Management  
❌ Quality Management  
❌ Stakeholder Management  
❌ Resource Management  
❌ Procurement  
❌ Change Management  
❌ Lessons Learned  
❌ EVM Metrics  
❌ Advanced Gantt (dependencies, critical path)  
❌ WebSocket real-time updates  
❌ Advanced reporting

---

This plan focuses **ONLY on core flows** to make the project management system fully functional for day-to-day use. Once these are complete, we can consider advanced features.
