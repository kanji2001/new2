/**
 * GanttContext - Centralized state management for Gantt components
 * Manages scroll positions, cell widths, visible tasks, and collapse state
 */

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { GanttTask, DEFAULT_TASKS } from '../components/gantt/GanttSidebar';

interface GanttContextValue {
  // Scroll positions
  scrollTop: number;
  timelineScrollLeft: number;
  setScrollTop: (value: number) => void;
  setTimelineScrollLeft: (value: number) => void;
  
  // Cell width from timeline
  cellWidth: number;
  setCellWidth: (value: number) => void;
  
  // Tasks and visibility
  tasks: GanttTask[];
  visibleTasks: GanttTask[];
  setVisibleTasks: (tasks: GanttTask[]) => void;
  
  // Collapse state
  collapsed: Set<string>;
  toggleCollapse: (taskId: string) => void;
  
  // Computed values
  visibleRowCount: number;
}

const GanttContext = createContext<GanttContextValue | undefined>(undefined);

interface GanttProviderProps {
  children: ReactNode;
  initialTasks?: GanttTask[];
}

export function GanttProvider({ children, initialTasks = DEFAULT_TASKS }: GanttProviderProps) {
  const [scrollTop, setScrollTop] = useState(0);
  const [timelineScrollLeft, setTimelineScrollLeft] = useState(0);
  const [cellWidth, setCellWidth] = useState(40);
  const [tasks] = useState<GanttTask[]>(initialTasks);
  const [visibleTasks, setVisibleTasks] = useState<GanttTask[]>(initialTasks);
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const toggleCollapse = useCallback((taskId: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  }, []);

  const value: GanttContextValue = {
    scrollTop,
    timelineScrollLeft,
    setScrollTop,
    setTimelineScrollLeft,
    cellWidth,
    setCellWidth,
    tasks,
    visibleTasks,
    setVisibleTasks,
    collapsed,
    toggleCollapse,
    visibleRowCount: visibleTasks.length,
  };

  return <GanttContext.Provider value={value}>{children}</GanttContext.Provider>;
}

export function useGantt() {
  const context = useContext(GanttContext);
  if (!context) {
    throw new Error('useGantt must be used within a GanttProvider');
  }
  return context;
}
