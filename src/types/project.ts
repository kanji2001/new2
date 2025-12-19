// Hierarchical Project Management Types

export type ProjectStatus = 'planning' | 'active' | 'on-hold' | 'completed' | 'archived';
export type ModuleStatus = 'not-started' | 'in-progress' | 'completed';
export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';
export type UserRole = 'owner' | 'admin' | 'member' | 'viewer';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: Date;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedBy: string;
  uploadedAt: Date;
}

export interface Task {
  id: string;
  subModuleId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: string;
  assignee?: TeamMember;
  dueDate?: Date;
  startDate?: Date;
  estimatedHours?: number;
  actualHours?: number;
  progress?: number;
  order?: number;
  dependencies?: string[];
  labels?: string[];
  attachments?: Attachment[];
  comments?: Comment[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SubModule {
  id: string;
  moduleId: string;
  name: string;
  description?: string;
  status?: ModuleStatus;
  startDate?: Date;
  dueDate?: Date;
  estimatedHours?: number;
  actualHours?: number;
  progress?: number;
  order?: number;
  assigneeId?: string;
  assignee?: TeamMember;
  tasks?: Task[];
  dependencies?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Module {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  status?: ModuleStatus;
  startDate?: Date;
  dueDate?: Date;
  estimatedHours?: number;
  actualHours?: number;
  progress?: number;
  order?: number;
  leadId?: string;
  lead?: TeamMember;
  subModules?: SubModule[];
  dependencies?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  startDate: Date;
  endDate: Date;
  progress: number;
  ownerId: string;
  owner?: TeamMember;
  teamMembers: TeamMember[];
  modules: Module[];
  tags: string[];
  category?: string;
  isFavorite: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface HierarchyNode {
  id: string;
  type: 'project' | 'module' | 'submodule' | 'task';
  parentId: string | null;
  name: string;
  status: string;
  progress: number;
  startDate: Date;
  endDate: Date;
  children: HierarchyNode[];
  level: number;
  path: string[];
  isExpanded?: boolean;
}

export interface CreateProjectInput {
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: ProjectStatus;
  tags?: string[];
  category?: string;
}

export interface CreateModuleInput {
  projectId: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  leadId: string;
}

export interface CreateSubModuleInput {
  moduleId: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  assigneeId: string;
}

export interface CreateTaskInput {
  subModuleId: string;
  title: string;
  description: string;
  priority: TaskPriority;
  assigneeId: string;
  dueDate: Date;
  estimatedHours: number;
  labels?: string[];
}
