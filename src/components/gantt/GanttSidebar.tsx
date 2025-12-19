/**
 * GanttSidebar Component
 * Displays task/project labels on the left side of the Gantt grid with integrated bars
 * Synchronized with timeline using center marker as reference
 */

import { useRef, useEffect, useState } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useGantt } from '../../context/GanttContext';
import { GANTT_DUMMY_DATA } from './dummyData';

export interface GanttTask {
  id: string;
  name: string;
  type: 'project' | 'module' | 'submodule' | 'task';
  level: number;
}

export interface GanttSidebarProps {
  /** Height of each row (must match TimelineGrid gridRowHeight) */
  rowHeight?: number;
  
  /** Width of the sidebar */
  width?: number;
  
  /** Callback when a task is clicked */
  onTaskClick?: (taskId: string) => void;
}

const SIDEBAR_WIDTH = 280;
const ROW_HEIGHT = 60;

// Convert dummy data to GanttTask format
const convertToGanttTasks = (): GanttTask[] => {
  return GANTT_DUMMY_DATA.map(data => ({
    id: data.id,
    name: data.name,
    type: data.type,
    level: data.level,
  }));
};

// Tasks array from dummy data
export const DEFAULT_TASKS: GanttTask[] = convertToGanttTasks();

export function GanttSidebar({
  rowHeight = ROW_HEIGHT,
  width = SIDEBAR_WIDTH,
  onTaskClick,
}: GanttSidebarProps) {
  const { tasks, visibleTasks, setVisibleTasks, collapsed, toggleCollapse, scrollTop } = useGantt();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  // Sync sidebar scroll with grid scroll
  useEffect(() => {
    if (sidebarRef.current) {
      sidebarRef.current.scrollTop = scrollTop;
    }
  }, [scrollTop]);

  // Update current time every 100ms for bar animation sync
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Compute visible tasks when collapsed set changes or tasks change
  useEffect(() => {
    const result: GanttTask[] = [];
    const ancestorStack: { id: string; level: number }[] = [];

    for (let i = 0; i < tasks.length; i++) {
      const t = tasks[i];

      // Remove ancestors that are not actually ancestors of current
      while (ancestorStack.length > 0 && ancestorStack[ancestorStack.length - 1].level >= t.level) {
        ancestorStack.pop();
      }

      // If any ancestor is collapsed, skip
      const ancestorCollapsed = ancestorStack.some((a) => collapsed.has(a.id));
      if (!ancestorCollapsed) {
        result.push(t);
      }

      // Push current as potential ancestor for subsequent items
      ancestorStack.push({ id: t.id, level: t.level });
    }

    setVisibleTasks(result);
  }, [collapsed, tasks, setVisibleTasks]);
  
  const getIndentPadding = (level: number) => level * 20 + 16;
  
  const getTypeColor = (type: GanttTask['type']) => {
    switch (type) {
      case 'project': return '#3b82f6'; // Blue
      case 'module': return '#8b5cf6'; // Purple
      case 'submodule': return '#ec4899'; // Pink
      case 'task': return '#64748b'; // Gray
      default: return '#64748b';
    }
  };
  
  const getTypeFontWeight = (type: GanttTask['type']) => {
    switch (type) {
      case 'project': return 700; // Bold
      case 'module': return 600; // Semi-bold
      case 'submodule': return 500; // Medium
      case 'task': return 400; // Normal
      default: return 400;
    }
  };

  return (
    <>
      {/* Sidebar with task labels and integrated bars */}
      <Box
        ref={sidebarRef}
        className="gantt-sidebar"
        sx={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: width,
          height: '100%',
          backgroundColor: '#f8fafc',
          borderRight: '2px solid rgba(0, 0, 0, 0.5)',
          overflow: 'hidden',
          zIndex: 1400,
        }}
      >
        {/* Current time header */}
        <Box
          sx={{
            position: 'sticky',
            top: 0,
            backgroundColor: '#f1f5f9',
            borderBottom: '2px solid rgba(0, 0, 0, 0.3)',
            padding: '8px 12px',
            zIndex: 1500,
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#64748b' }}>
            Current: {currentTime.toLocaleTimeString()}
          </Typography>
        </Box>

        {/* Task rows */}
        {visibleTasks.map((task) => {
          const originalIndex = tasks.findIndex((t) => t.id === task.id);
          const hasChildren = tasks[originalIndex + 1]?.level > task.level;
          const isCollapsed = collapsed.has(task.id);

          return (
            <Box
              key={task.id}
              onClick={() => {
                if (hasChildren) {
                  toggleCollapse(task.id);
                } else {
                  onTaskClick?.(task.id);
                }
              }}
              sx={{
                height: rowHeight,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: `${getIndentPadding(task.level)}px`,
                paddingRight: 2,
                borderBottom: '1px solid rgba(0, 0, 0, 0.5)',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
                '&:hover': {
                  backgroundColor: '#e0f2fe',
                },
              }}
            >
              {hasChildren && (
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCollapse(task.id);
                  }}
                  sx={{ mr: 1 }}
                >
                  {isCollapsed ? <ExpandMoreIcon fontSize="small" /> : <ExpandLessIcon fontSize="small" />}
                </IconButton>
              )}

              <Typography
                sx={{
                  fontSize: '0.875rem',
                  fontWeight: getTypeFontWeight(task.type),
                  color: getTypeColor(task.type),
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {task.name}
              </Typography>
            </Box>
          );
        })}
      </Box>

      {/* Bars rendered in TimelineGrid for horizontal scroll sync */}
    </>
  );
}
