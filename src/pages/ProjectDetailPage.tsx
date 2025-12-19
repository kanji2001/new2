import { Box, Typography, Tabs, Tab, Button, Chip, LinearProgress, Breadcrumbs, Link, alpha } from '@mui/material';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import { useUI } from '../context/UIContext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FolderIcon from '@mui/icons-material/Folder';
import AddIcon from '@mui/icons-material/Add';
import { Project, ProjectStatus, Module, SubModule } from '../types/project';
import { CreateModuleModal } from '../components/modals/CreateModuleModal';
import { CreateSubModuleModal } from '../components/modals/CreateSubModuleModal';
import { CreateTaskModal } from '../components/modals/CreateTaskModal';
import { EditProjectModal } from '../components/modals/EditProjectModal';
import { ModuleCard } from '../components/modules/ModuleCard';
import { SubModuleCard } from '../components/submodules/SubModuleCard';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const statusConfig: Record<ProjectStatus, { label: string; color: any }> = {
  planning: { label: 'Planning', color: 'default' },
  active: { label: 'Active', color: 'primary' },
  'on-hold': { label: 'On Hold', color: 'warning' },
  completed: { label: 'Completed', color: 'success' },
  archived: { label: 'Archived', color: 'default' },
};

function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const { projects, updateProject, createModule, createSubModule } = useProjects();
  const { openModal } = useUI();
  
  const project = projects.find(p => p.id === id) || null;

  const handleCreateModule = async (module: Partial<Module>) => {
    try {
      await createModule(module);
    } catch (error) {
      console.error('Failed to create module:', error);
    }
  };

  const handleCreateSubModule = async (subModule: Partial<SubModule>) => {
    try {
      await createSubModule(subModule);
    } catch (error) {
      console.error('Failed to create sub-module:', error);
    }
  };

  const handleSaveProject = async (p: Project) => {
    try {
      await updateProject(p.id, p);
    } catch (error) {
      console.error('Failed to update project:', error);
    }
  };

  const handleEditModule = (module: Module) => {
    openModal('editModule', module);
  };

  const handleDeleteModule = (moduleId: string) => {
    openModal('deleteConfirmation', { type: 'module', id: moduleId });
  };

  const handleAddSubModule = (moduleId: string, moduleName?: string) => {
    openModal('createSubModule', { moduleId, moduleName });
  };

  const handleEditSubModule = (subModule: SubModule) => {
    openModal('editSubModule', subModule);
  };

  const handleDeleteSubModule = (subModuleId: string) => {
    openModal('deleteConfirmation', { type: 'subModule', id: subModuleId });
  };

  const handleAddTask = (subModuleId: string) => {
    openModal('createTask', { subModuleId });
  };

  if (!project) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <Typography>Loading project...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          component="button"
          onClick={() => navigate('/projects')}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            color: 'text.secondary',
            textDecoration: 'none',
            '&:hover': { color: 'primary.main' },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: 16 }} />
          Projects
        </Link>
        <Typography color="text.primary">{project.name}</Typography>
      </Breadcrumbs>

      {/* Project Header */}
      <Box
        sx={{
          mb: 4,
          pb: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                  color: 'primary.main',
                }}
              >
                <FolderIcon sx={{ fontSize: 32 }} />
              </Box>
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    mb: 0.5,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {project.name}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Chip
                    label={statusConfig[project.status].label}
                    color={statusConfig[project.status].color}
                    size="small"
                    sx={{ fontWeight: 600, borderRadius: 1.5 }}
                  />
                  {project.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      variant="outlined"
                      sx={{ borderRadius: 1.5 }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              {project.description}
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  Progress
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                  <LinearProgress
                    variant="determinate"
                    value={project.progress}
                    sx={{
                      width: 120,
                      height: 6,
                      borderRadius: 3,
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 3,
                        bgcolor: 'primary.main',
                      },
                    }}
                  />
                  <Typography variant="body2" color="primary.main" sx={{ fontWeight: 700 }}>
                    {project.progress}%
                  </Typography>
                </Box>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  Start Date
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 600 }}>
                  {project.startDate.toLocaleDateString()}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  End Date
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 600 }}>
                  {project.endDate.toLocaleDateString()}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                },
              }}
              onClick={() => openModal('editProject', project)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              startIcon={<ShareIcon />}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                },
              }}
            >
              Share
            </Button>
            <Button
              variant="outlined"
              sx={{
                minWidth: 48,
                borderRadius: 2,
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                },
              }}
            >
              <MoreVertIcon />
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
              minWidth: 120,
            },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Modules" />
          <Tab label="Timeline" />
          <Tab label="Team" />
          <Tab label="Files" />
          <Tab label="Activity" />
          <Tab label="Settings" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <TabPanel value={activeTab} index={0}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Project Overview
        </Typography>
        <Typography color="text.secondary">
          Overview content coming soon...
        </Typography>
      </TabPanel>

      <EditProjectModal open={false} onClose={() => {}} project={project} onSave={handleSaveProject} />

      <TabPanel value={activeTab} index={1}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Modules & Sub-Modules
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => openModal('createModule', { projectId: id })}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Add Module
          </Button>
        </Box>
        
        {project.modules && project.modules.length > 0 ? (
          <Box>
            {project.modules.map((module) => (
              <ModuleCard
                key={module.id}
                module={module}
                onEdit={handleEditModule}
                onDelete={handleDeleteModule}
                onAddSubModule={(moduleId) => handleAddSubModule(moduleId, module.name)}
              >
                {module.subModules && module.subModules.length > 0 && (
                  <Box sx={{ mt: 2, ml: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {module.subModules.map((subModule) => (
                      <SubModuleCard
                        key={subModule.id}
                        subModule={subModule}
                        onEdit={handleEditSubModule}
                        onDelete={handleDeleteSubModule}
                        onAddTask={handleAddTask}
                      />
                    ))}
                  </Box>
                )}
              </ModuleCard>
            ))}
          </Box>
        ) : (
          <Box sx={{ bgcolor: (theme) => alpha(theme.palette.info.main, 0.02), p: 3, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
              No modules yet. Click "Add Module" to create your first module and start organizing your project.
            </Typography>
          </Box>
        )}
      </TabPanel>

      <TabPanel value={activeTab} index={2}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Timeline View
        </Typography>
        <Typography color="text.secondary">
          Timeline visualization coming soon...
        </Typography>
      </TabPanel>

      <TabPanel value={activeTab} index={3}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Team Members
        </Typography>
        <Typography color="text.secondary">
          Team management coming soon...
        </Typography>
      </TabPanel>

      <TabPanel value={activeTab} index={4}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Files & Documents
        </Typography>
        <Typography color="text.secondary">
          File management coming soon...
        </Typography>
      </TabPanel>

      <TabPanel value={activeTab} index={5}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Activity Feed
        </Typography>
        <Typography color="text.secondary">
          Activity feed coming soon...
        </Typography>
      </TabPanel>

      <TabPanel value={activeTab} index={6}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Project Settings
        </Typography>
        <Typography color="text.secondary">
          Settings panel coming soon...
        </Typography>
      </TabPanel>

      {/* Modals */}
      <CreateModuleModal
        open={false}
        onClose={() => {}}
        onSave={handleCreateModule}
        projectId={id || ''}
      />

      <CreateSubModuleModal
        open={false}
        onClose={() => {}}
        onSave={handleCreateSubModule}
        moduleId={''}
        moduleName={''}
      />

      <CreateTaskModal
        open={false}
        onClose={() => {}}
        onSave={() => {}}
        subModuleId={''}
      />
    </Box>
  );
}

export default ProjectDetailPage;
