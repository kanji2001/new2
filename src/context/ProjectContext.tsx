import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Project, Module, SubModule } from '../types/project';
import { localStore } from '../services/localStore';

interface ProjectContextValue {
  // Projects
  projects: Project[];
  currentProject: Project | null;
  loadProjects: () => Promise<void>;
  createProject: (project: Partial<Project>) => Promise<void>;
  updateProject: (projectId: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (projectId: string) => Promise<void>;
  setCurrentProject: (project: Project | null) => void;
  
  // Modules
  createModule: (module: Partial<Module>) => Promise<void>;
  updateModule: (projectId: string, moduleId: string, updates: Partial<Module>) => Promise<void>;
  deleteModule: (projectId: string, moduleId: string) => Promise<void>;
  
  // SubModules
  createSubModule: (subModule: Partial<SubModule>) => Promise<void>;
  updateSubModule: (moduleId: string, subModuleId: string, updates: Partial<SubModule>) => Promise<void>;
  deleteSubModule: (moduleId: string, subModuleId: string) => Promise<void>;
  
  // Loading states
  isLoading: boolean;
  error: string | null;
}

const ProjectContext = createContext<ProjectContextValue | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load projects from localStorage
  const loadProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const storedProjects = localStore.getProjects();
      setProjects(storedProjects);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load projects on mount
  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  // Create project
  const createProject = useCallback(async (projectData: Partial<Project>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const newProject: Project = {
        id: String(Date.now()),
        name: projectData.name || 'Untitled Project',
        description: projectData.description || '',
        status: (projectData.status as Project['status']) || 'planning',
        startDate: projectData.startDate || new Date(),
        endDate: projectData.endDate || new Date(),
        progress: 0,
        ownerId: projectData.ownerId || '1',
        teamMembers: projectData.teamMembers || [],
        modules: [],
        tags: projectData.tags || [],
        category: projectData.category,
        isFavorite: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updatedProjects = [...projects, newProject];
      localStore.saveProjects(updatedProjects);
      setProjects(updatedProjects);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects]);

  // Update project
  const updateProject = useCallback(async (projectId: string, updates: Partial<Project>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const updatedProject = localStore.updateProject(projectId, updates);
      if (updatedProject) {
        const updatedProjects = projects.map(p => p.id === projectId ? updatedProject : p);
        setProjects(updatedProjects);
        
        if (currentProject?.id === projectId) {
          setCurrentProject(updatedProject);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, currentProject]);

  // Delete project
  const deleteProject = useCallback(async (projectId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const updatedProjects = projects.filter(p => p.id !== projectId);
      localStore.saveProjects(updatedProjects);
      setProjects(updatedProjects);
      
      if (currentProject?.id === projectId) {
        setCurrentProject(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, currentProject]);

  // Create module
  const createModule = useCallback(async (moduleData: Partial<Module>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (!moduleData.projectId) {
        throw new Error('Project ID is required');
      }

      const newModule: Module = {
        id: String(Date.now()),
        projectId: moduleData.projectId,
        name: moduleData.name || 'Untitled Module',
        description: moduleData.description,
        status: moduleData.status || 'not-started',
        startDate: moduleData.startDate,
        dueDate: moduleData.dueDate,
        estimatedHours: moduleData.estimatedHours,
        actualHours: 0,
        progress: 0,
        order: moduleData.order,
        leadId: moduleData.leadId,
        subModules: [],
        dependencies: moduleData.dependencies || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const project = projects.find(p => p.id === moduleData.projectId);
      if (project) {
        project.modules = [...(project.modules || []), newModule];
        await updateProject(project.id, project);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create module');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, updateProject]);

  // Update module
  const updateModule = useCallback(async (projectId: string, moduleId: string, updates: Partial<Module>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const project = projects.find(p => p.id === projectId);
      if (project) {
        project.modules = project.modules?.map(m => 
          m.id === moduleId ? { ...m, ...updates, updatedAt: new Date() } : m
        );
        await updateProject(projectId, project);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update module');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, updateProject]);

  // Delete module
  const deleteModule = useCallback(async (projectId: string, moduleId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const project = projects.find(p => p.id === projectId);
      if (project) {
        project.modules = project.modules?.filter(m => m.id !== moduleId);
        await updateProject(projectId, project);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete module');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, updateProject]);

  // Create sub-module
  const createSubModule = useCallback(async (subModuleData: Partial<SubModule>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (!subModuleData.moduleId) {
        throw new Error('Module ID is required');
      }

      const newSubModule: SubModule = {
        id: String(Date.now()),
        moduleId: subModuleData.moduleId,
        name: subModuleData.name || 'Untitled SubModule',
        description: subModuleData.description,
        status: subModuleData.status || 'not-started',
        startDate: subModuleData.startDate,
        dueDate: subModuleData.dueDate,
        estimatedHours: subModuleData.estimatedHours,
        actualHours: 0,
        progress: 0,
        order: subModuleData.order,
        assigneeId: subModuleData.assigneeId,
        tasks: [],
        dependencies: subModuleData.dependencies || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      // Find project and module
      for (const project of projects) {
        const module = project.modules?.find(m => m.id === subModuleData.moduleId);
        if (module) {
          module.subModules = [...(module.subModules || []), newSubModule];
          await updateProject(project.id, project);
          break;
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create sub-module');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, updateProject]);

  // Update sub-module
  const updateSubModule = useCallback(async (moduleId: string, subModuleId: string, updates: Partial<SubModule>) => {
    try {
      setIsLoading(true);
      setError(null);
      
      for (const project of projects) {
        const module = project.modules?.find(m => m.id === moduleId);
        if (module) {
          module.subModules = module.subModules?.map(sm =>
            sm.id === subModuleId ? { ...sm, ...updates, updatedAt: new Date() } : sm
          );
          await updateProject(project.id, project);
          break;
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update sub-module');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, updateProject]);

  // Delete sub-module
  const deleteSubModule = useCallback(async (moduleId: string, subModuleId: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      for (const project of projects) {
        const module = project.modules?.find(m => m.id === moduleId);
        if (module) {
          module.subModules = module.subModules?.filter(sm => sm.id !== subModuleId);
          await updateProject(project.id, project);
          break;
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete sub-module');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [projects, updateProject]);

  const value: ProjectContextValue = {
    projects,
    currentProject,
    loadProjects,
    createProject,
    updateProject,
    deleteProject,
    setCurrentProject,
    createModule,
    updateModule,
    deleteModule,
    createSubModule,
    updateSubModule,
    deleteSubModule,
    isLoading,
    error,
  };

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProjects() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
}
