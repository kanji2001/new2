import { Box, Typography, Button, Card, alpha, IconButton, ToggleButtonGroup, ToggleButton, TextField, InputAdornment, Grid } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../context/ProjectContext';
import { useUI } from '../context/UIContext';
import AddIcon from '@mui/icons-material/Add';
import GridViewIcon from '@mui/icons-material/GridView';
import ViewListIcon from '@mui/icons-material/ViewList';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import FolderIcon from '@mui/icons-material/Folder';
import { EmptyState } from '../components/common/EmptyState';
import { ProjectCard } from '../components/common/ProjectCard';
import { CreateProjectModal } from '../components/modals/CreateProjectModal';

function ProjectsPage() {
  const navigate = useNavigate();
  const { projects, createProject } = useProjects();
  const { viewMode, setViewMode, searchQuery, setSearchQuery, openModal } = useUI();

  const handleCreateProject = async (projectData: any) => {
    try {
      await createProject(projectData);
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  // Helper function to calculate task counts from project hierarchy
  const getTaskCounts = (project: any) => {
    let totalTasks = 0;
    let tasksCompleted = 0;
    
    project.modules?.forEach((module: any) => {
      module.subModules?.forEach((subModule: any) => {
        const subModuleTasks = subModule.tasks || [];
        totalTasks += subModuleTasks.length;
        tasksCompleted += subModuleTasks.filter((task: any) => task.status === 'done').length;
      });
    });
    
    return { totalTasks, tasksCompleted };
  };

  // Note: projects state is initialized above with mock data

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header Section */}
      <Box
        sx={{
          mb: 4,
          pb: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                mb: 1,
                background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Projects
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
              Manage and organize all your projects in one place
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            size="large"
            onClick={() => openModal('createProject')}
            sx={{
              px: 3,
              py: 1.5,
              fontWeight: 600,
              borderRadius: 2,
              textTransform: 'none',
              boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
              '&:hover': {
                boxShadow: (theme) => `0 6px 16px ${alpha(theme.palette.primary.main, 0.4)}`,
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Create Project
          </Button>
        </Box>

        {/* Search and Filters */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            sx={{
              flex: 1,
              maxWidth: 400,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                transition: 'all 0.2s ease',
                '&:hover': {
                  boxShadow: (theme) => `0 0 0 2px ${alpha(theme.palette.primary.main, 0.1)}`,
                },
                '&.Mui-focused': {
                  boxShadow: (theme) => `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
          />
          <IconButton
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              },
            }}
          >
            <FilterListIcon />
          </IconButton>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_, newView) => newView && setViewMode(newView)}
            sx={{
              '& .MuiToggleButton-root': {
                border: '1px solid',
                borderColor: 'divider',
                '&.Mui-selected': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                  color: 'primary.main',
                  borderColor: 'primary.main',
                  '&:hover': {
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.18),
                  },
                },
              },
            }}
          >
            <ToggleButton value="grid">
              <GridViewIcon />
            </ToggleButton>
            <ToggleButton value="list">
              <ViewListIcon />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {/* Projects Content */}
      {projects.length === 0 ? (
        <Card
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <EmptyState
            icon={FolderIcon}
            title="No projects yet"
            description="Start by creating your first project to organize your work, track progress, and collaborate with your team"
            actionLabel="Create Your First Project"
            onAction={() => openModal('createProject')}
          />
        </Card>
      ) : (
        <Grid container spacing={3}>
          {projects.map((project) => {
            const { totalTasks, tasksCompleted } = getTaskCounts(project);
            const status = project.status === 'active' ? 'active' : 
                          project.status === 'completed' ? 'completed' : 'on-hold';
            return (
              <Grid item xs={12} sm={6} md={4} key={project.id}>
                <ProjectCard
                  id={project.id}
                  name={project.name}
                  description={project.description}
                  status={status}
                  progress={project.progress}
                  dueDate={project.endDate ? new Date(project.endDate).toLocaleDateString() : undefined}
                  tasksCompleted={tasksCompleted}
                  totalTasks={totalTasks}
                  teamMembers={project.teamMembers?.map((m: any) => ({ name: m.name, avatar: m.avatar })) || []}
                  onClick={() => navigate(`/projects/${project.id}`)}
                />
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Create Project Modal */}
      <CreateProjectModal
        open={false}
        onClose={() => {}}
        onSubmit={handleCreateProject}
      />
    </Box>
  );
}

export default ProjectsPage;
