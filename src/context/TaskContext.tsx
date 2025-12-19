import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Task } from '../types/project';
import { localStore } from '../services/localStore';

interface TaskContextValue {
  // Tasks
  tasks: Task[];
  loadTasks: () => Promise<void>;
  createTask: (task: Partial<Task>) => Promise<void>;
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  toggleTaskComplete: (taskId: string, completed: boolean) => Promise<void>;
  
  // Filters
  getTasksByStatus: (status: Task['status']) => Task[];
  getTasksByPriority: (priority: Task['priority']) => Task[];
  getTasksByAssignee: (assigneeId: string) => Task[];
  getTasksBySubModule: (subModuleId: string) => Task[];
  getTodayTasks: () => Task[];
  getUpcomingTasks: () => Task[];
  getOverdueTasks: () => Task[];
  
  // Loading states
  isLoading: boolean;
  error: string | null;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load tasks from localStorage
  const loadTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const storedTasks = localStore.getTasks();
      setTasks(storedTasks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Create task
  const createTask = useCallback(async (taskData: Partial<Task>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const newTask: Task = {
        id: String(Date.now()),
        subModuleId: taskData.subModuleId || '0',
        title: taskData.title || 'Untitled Task',
        description: taskData.description,
        status: taskData.status || 'todo',
        priority: taskData.priority || 'medium',
        assigneeId: taskData.assigneeId,
        assignee: taskData.assignee,
        dueDate: taskData.dueDate,
        startDate: taskData.startDate,
        estimatedHours: taskData.estimatedHours,
        actualHours: 0,
        progress: 0,
        order: taskData.order,
        dependencies: taskData.dependencies || [],
        labels: taskData.labels || [],
        attachments: [],
        comments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const createdTask = localStore.createTask(newTask);
      setTasks(prev => [createdTask, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update task
  const updateTask = useCallback(async (taskId: string, updates: Partial<Task>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const updatedTask = localStore.updateTask(taskId, updates);
      if (updatedTask) {
        setTasks(prev => prev.map(t => t.id === taskId ? updatedTask : t));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Delete task
  const deleteTask = useCallback(async (taskId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      localStore.deleteTask(taskId);
      setTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Toggle task complete
  const toggleTaskComplete = useCallback(async (taskId: string, completed: boolean) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const status = completed ? 'done' : 'todo';
      const progress = completed ? 100 : 0;
      await updateTask(taskId, { status, progress });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [updateTask]);

  // Filter functions
  const getTasksByStatus = useCallback((status: Task['status']) => {
    return tasks.filter(t => t.status === status);
  }, [tasks]);

  const getTasksByPriority = useCallback((priority: Task['priority']) => {
    return tasks.filter(t => t.priority === priority);
  }, [tasks]);

  const getTasksByAssignee = useCallback((assigneeId: string) => {
    return tasks.filter(t => t.assigneeId === assigneeId);
  }, [tasks]);

  const getTasksBySubModule = useCallback((subModuleId: string) => {
    return tasks.filter(t => t.subModuleId === subModuleId);
  }, [tasks]);

  const getTodayTasks = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    return tasks.filter(t => 
      t.dueDate && 
      new Date(t.dueDate) >= today && 
      new Date(t.dueDate) < tomorrow &&
      t.status !== 'done'
    );
  }, [tasks]);

  const getUpcomingTasks = useCallback(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    return tasks.filter(t => 
      t.dueDate && 
      new Date(t.dueDate) >= tomorrow &&
      t.status !== 'done'
    );
  }, [tasks]);

  const getOverdueTasks = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return tasks.filter(t => 
      t.dueDate && 
      new Date(t.dueDate) < today &&
      t.status !== 'done'
    );
  }, [tasks]);

  const value: TaskContextValue = {
    tasks,
    loadTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    getTasksByStatus,
    getTasksByPriority,
    getTasksByAssignee,
    getTasksBySubModule,
    getTodayTasks,
    getUpcomingTasks,
    getOverdueTasks,
    isLoading,
    error,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
