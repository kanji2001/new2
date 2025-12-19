import { Project, Task } from '../types/project';

const PROJECTS_KEY = 'ps_projects_v1';
const TASKS_KEY = 'ps_tasks_v1';

function safeParse<T>(s: string | null, fallback: T): T {
  try {
    return s ? JSON.parse(s, (_k, v) => {
      if (typeof v === 'string' && /\d{4}-\d{2}-\d{2}T/.test(v)) return new Date(v);
      return v;
    }) : fallback;
  } catch {
    return fallback;
  }
}

export const localStore = {
  getProjects(): Project[] {
    return safeParse<Project[]>(localStorage.getItem(PROJECTS_KEY), []);
  },
  saveProjects(projects: Project[]) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  },
  getTasks(): Task[] {
    return safeParse<Task[]>(localStorage.getItem(TASKS_KEY), []);
  },
  saveTasks(tasks: Task[]) {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  },
  createTask(task: Task) {
    const tasks = this.getTasks();
    tasks.unshift(task);
    this.saveTasks(tasks);
    return task;
  },
  updateTask(taskId: string, patch: Partial<Task>) {
    const tasks = this.getTasks();
    const idx = tasks.findIndex((t) => t.id === taskId);
    if (idx === -1) return null;
    tasks[idx] = { ...tasks[idx], ...patch, updatedAt: new Date() } as Task;
    this.saveTasks(tasks);
    return tasks[idx];
  },
  deleteTask(taskId: string) {
    let tasks = this.getTasks();
    tasks = tasks.filter((t) => t.id !== taskId);
    this.saveTasks(tasks);
  },
  // Basic helpers for modules/submodules stored inside projects
  updateProject(projectId: string, patch: Partial<Project>) {
    const projects = this.getProjects();
    const i = projects.findIndex((p) => p.id === projectId);
    if (i === -1) return null;
    projects[i] = { ...projects[i], ...patch, updatedAt: new Date() } as Project;
    this.saveProjects(projects);
    return projects[i];
  },
};

export function statusToProgress(status: Task['status']) {
  switch (status) {
    case 'todo': return 0;
    case 'in-progress': return 50;
    case 'review': return 75;
    case 'done': return 100;
    default: return 0;
  }
}

export function rollupProgressForProject(project: Project, tasks: Task[]) {
  // compute submodule -> module -> project rollup
  const modules = project.modules || [];
  modules.forEach((mod) => {
    const subModules = mod.subModules || [];
    subModules.forEach((sm) => {
      const smTasks = tasks.filter((t) => t.subModuleId === sm.id);
      if (smTasks.length === 0) {
        sm.progress = 0;
      } else {
        sm.progress = Math.round(smTasks.reduce((acc, t) => acc + (t.progress ?? statusToProgress(t.status)), 0) / smTasks.length);
      }
    });
    if (subModules.length === 0) {
      mod.progress = 0;
    } else {
      mod.progress = Math.round(subModules.reduce((acc, sm) => acc + (sm.progress ?? 0), 0) / subModules.length);
    }
  });
  if (modules.length === 0) {
    project.progress = 0;
  } else {
    project.progress = Math.round(modules.reduce((acc, m) => acc + (m.progress ?? 0), 0) / modules.length);
  }
  return project;
}

export default localStore;
