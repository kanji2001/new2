/**
 * ModalManager Component
 * 
 * Centralized modal management using UIContext
 * Eliminates prop drilling by managing all modal state through context
 */

import { useUI } from '../context/UIContext';
import { useProjects } from '../context/ProjectContext';
import { useTasks } from '../context/TaskContext';
import { Project, Module, SubModule, Task } from '../types/project';

// Import all modal components
import { CreateProjectModal } from './modals/CreateProjectModal';
import { EditProjectModal } from './modals/EditProjectModal';
import { CreateModuleModal } from './modals/CreateModuleModal';
import { EditModuleModal } from './modals/EditModuleModal';
import { EditSubModuleModal } from './modals/EditSubModuleModal';
import { EditTaskModal } from './modals/EditTaskModal';

/**
 * Modal Manager
 * 
 * Renders the appropriate modal based on UIContext state
 * Handles all modal logic without prop drilling
 */
export function ModalManager() {
  const { activeModal, modalData, closeModal } = useUI();
  const { projects, createProject, updateProject, createModule } = useProjects();
  const { updateTask } = useTasks();

  // Create Project Modal
  if (activeModal === 'createProject') {
    return (
      <CreateProjectModal
        open={true}
        onClose={closeModal}
        onSubmit={async (projectData: any) => {
          try {
            await createProject(projectData as Partial<Project>);
            closeModal();
          } catch (error) {
            console.error('Failed to create project:', error);
          }
        }}
      />
    );
  }

  // Edit Project Modal
  if (activeModal === 'editProject' && modalData) {
    return (
      <EditProjectModal
        open={true}
        onClose={closeModal}
        project={modalData as Project}
        onSave={async (project: Project) => {
          try {
            await updateProject(project.id, project);
            closeModal();
          } catch (error) {
            console.error('Failed to update project:', error);
          }
        }}
      />
    );
  }

  // Create Module Modal
  if (activeModal === 'createModule') {
    return (
      <CreateModuleModal
        open={true}
        onClose={closeModal}
        onSave={async (moduleData: Partial<Module>) => {
          try {
            await createModule(moduleData);
            closeModal();
          } catch (error) {
            console.error('Failed to create module:', error);
          }
        }}
        projectId={modalData?.projectId || ''}
      />
    );
  }

  // Edit Module Modal
  if (activeModal === 'editModule' && modalData) {
    return (
      <EditModuleModal
        open={true}
        onClose={closeModal}
        module={modalData as Module}
        onSave={async (module: Module) => {
          try {
            const project = projects.find((p: Project) =>
              p.modules.some((m: Module) => m.id === module.id)
            );
            if (project) {
              await updateProject(project.id, {
                ...project,
                modules: project.modules.map(m => m.id === module.id ? module : m)
              });
            }
            closeModal();
          } catch (error) {
            console.error('Failed to update module:', error);
          }
        }}
      />
    );
  }

  // Edit SubModule Modal
  if (activeModal === 'editSubModule' && modalData) {
    return (
      <EditSubModuleModal
        open={true}
        onClose={closeModal}
        subModule={modalData as SubModule}
        onSave={async (subModule: SubModule) => {
          try {
            const project = projects.find((p: Project) =>
              p.modules.some((m: Module) => 
                m.subModules?.some((sm: SubModule) => sm.id === subModule.id)
              )
            );
            const module = project?.modules.find((m: Module) =>
              m.subModules?.some((sm: SubModule) => sm.id === subModule.id)
            );
            if (project && module) {
              await updateProject(project.id, {
                ...project,
                modules: project.modules.map(m => 
                  m.id === module.id 
                    ? { ...m, subModules: m.subModules?.map(sm => sm.id === subModule.id ? subModule : sm) }
                    : m
                )
              });
            }
            closeModal();
          } catch (error) {
            console.error('Failed to update sub-module:', error);
          }
        }}
      />
    );
  }

  // Edit Task Modal
  if (activeModal === 'editTask' && modalData) {
    return (
      <EditTaskModal
        open={true}
        onClose={closeModal}
        task={modalData as Task}
        onSave={async (task: Task) => {
          try {
            await updateTask(task.id, task);
            closeModal();
          } catch (error) {
            console.error('Failed to update task:', error);
          }
        }}
      />
    );
  }

  return null;
}
