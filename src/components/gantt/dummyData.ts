/**
 * Dummy Gantt data for demonstration
 * Date range: 17 Dec 2025 07:45:10 to 22 Dec 2025 12:00:00
 */

export interface GanttBarData {
  id: string;
  name: string;
  type: 'project' | 'module' | 'submodule' | 'task';
  level: number;
  startDate: string; // ISO format: "2025-12-17T07:45:10"
  endDate: string;
  progress: number; // 0-100
  color: string;
}

const baseStartDate = new Date(2025, 11, 17, 7, 45, 10); // Dec 17, 2025
const baseEndDate = new Date(2025, 11, 22, 12, 0, 0);    // Dec 22, 2025

function formatISO(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export const GANTT_DUMMY_DATA: GanttBarData[] = [
  // 🧪 TEST TASK - Easy to edit for testing bar positioning
  // Start: 20 Dec 2025 12:49:00
  // End: 21 Dec 2025 10:00:00
  // Edit the dates below to test different time ranges:
  {
    id: 'test-task-1',
    name: '🧪 Test Task (Editable)',
    type: 'task',
    level: 0,
    startDate: formatISO(new Date(2025, 11, 20, 10, 42, 0)), // 20 Dec 2025 12:49:00
    endDate: formatISO(new Date(2025, 11, 20, 10, 43, 0)),   // 21 Dec 2025 10:00:00
    progress: 50,
    color: '#ef4444', // Red color to make it stand out
  },
  {
    id: 'proj-1',
    name: 'Website Redesign Project',
    type: 'project',
    level: 0,
    startDate: formatISO(new Date(2025, 11, 17, 7, 45, 10)),
    endDate: formatISO(new Date(2025, 11, 22, 12, 0, 0)),
    progress: 65,
    color: '#3b82f6',
  },
  {
    id: 'mod-1',
    name: 'Design Phase',
    type: 'module',
    level: 1,
    startDate: formatISO(new Date(2025, 11, 17, 7, 45, 10)),
    endDate: formatISO(new Date(2025, 11, 18, 18, 30, 0)),
    progress: 100,
    color: '#8b5cf6',
  },
  {
    id: 'task-1',
    name: 'Create wireframes',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 17, 7, 45, 10)),
    endDate: formatISO(new Date(2025, 11, 17, 15, 0, 0)),
    progress: 100,
    color: '#10b981',
  },
  {
    id: 'task-2',
    name: 'Design mockups',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 17, 15, 30, 0)),
    endDate: formatISO(new Date(2025, 11, 18, 10, 0, 0)),
    progress: 100,
    color: '#10b981',
  },
  {
    id: 'task-3',
    name: 'Review & approve',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 18, 10, 30, 0)),
    endDate: formatISO(new Date(2025, 11, 18, 18, 30, 0)),
    progress: 100,
    color: '#10b981',
  },
  {
    id: 'mod-2',
    name: 'Development Phase',
    type: 'module',
    level: 1,
    startDate: formatISO(new Date(2025, 11, 18, 19, 0, 0)),
    endDate: formatISO(new Date(2025, 11, 21, 16, 0, 0)),
    progress: 45,
    color: '#8b5cf6',
  },
  {
    id: 'task-4',
    name: 'Setup development environment',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 18, 19, 0, 0)),
    endDate: formatISO(new Date(2025, 11, 19, 9, 0, 0)),
    progress: 100,
    color: '#f59e0b',
  },
  {
    id: 'task-5',
    name: 'Frontend development',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 19, 9, 30, 0)),
    endDate: formatISO(new Date(2025, 11, 20, 17, 0, 0)),
    progress: 60,
    color: '#f59e0b',
  },
  {
    id: 'task-6',
    name: 'Backend API integration',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 20, 8, 0, 0)),
    endDate: formatISO(new Date(2025, 11, 21, 12, 0, 0)),
    progress: 30,
    color: '#ef4444',
  },
  {
    id: 'mod-3',
    name: 'Testing & QA',
    type: 'module',
    level: 1,
    startDate: formatISO(new Date(2025, 11, 21, 13, 0, 0)),
    endDate: formatISO(new Date(2025, 11, 22, 12, 0, 0)),
    progress: 0,
    color: '#8b5cf6',
  },
  {
    id: 'task-7',
    name: 'Unit testing',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 21, 13, 0, 0)),
    endDate: formatISO(new Date(2025, 11, 21, 18, 0, 0)),
    progress: 0,
    color: '#94a3b8',
  },
  {
    id: 'task-8',
    name: 'Integration testing',
    type: 'task',
    level: 2,
    startDate: formatISO(new Date(2025, 11, 21, 18, 30, 0)),
    endDate: formatISO(new Date(2025, 11, 22, 12, 0, 0)),
    progress: 0,
    color: '#94a3b8',
  },
];
