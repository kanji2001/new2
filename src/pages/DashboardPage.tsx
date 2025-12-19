import { Box, Typography, Grid, Card, Button, Fab, alpha } from '@mui/material';
import { useNavigate } from 'react-router-dom';
// import { useAuth } from '@planetskool/auth';
import { useProjects } from '../context/ProjectContext';
import { useTasks } from '../context/TaskContext';
import { useUI } from '../context/UIContext';
import FolderIcon from '@mui/icons-material/Folder';
import TaskIcon from '@mui/icons-material/Task';
import GroupIcon from '@mui/icons-material/Group';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AddIcon from '@mui/icons-material/Add';
import TimelineIcon from '@mui/icons-material/Timeline';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { StatCard } from '../components/common/StatCard';
import { EmptyState } from '../components/common/EmptyState';
import { CreateProjectModal } from '../components/modals/CreateProjectModal';

function DashboardPage() {
  // Authentication code commented out
  // const { authState } = useAuth();
  const navigate = useNavigate();
  const { projects, createProject } = useProjects();
  const { tasks } = useTasks();
  const { openModal } = useUI();

  const handleCreateProject = async (projectData: any) => {
    try {
      await createProject(projectData);
      navigate('/projects');
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  // Calculate stats from context data
  const stats = {
    totalProjects: projects.length,
    activeTasks: tasks.filter(t => t.status !== 'done').length,
    teamMembers: new Set(projects.flatMap(p => p.teamMembers?.map(m => m.id) || [])).size,
    completionRate: tasks.length > 0 
      ? Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100)
      : 0,
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Welcome Section */}
      <Box
        sx={{
          mb: 5,
          pb: 4,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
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
          Welcome back, User!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Here's what's happening with your projects today
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Total Projects"
            value={stats.totalProjects}
            icon={FolderIcon}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Active Tasks"
            value={stats.activeTasks}
            icon={TaskIcon}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Team Members"
            value={stats.teamMembers}
            icon={GroupIcon}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Completion"
            value={`${stats.completionRate}%`}
            icon={TrendingUpIcon}
            color="warning"
          />
        </Grid>
      </Grid>

      {/* Content Grid */}
      <Grid container spacing={3}>
        {/* Recent Projects */}
        <Grid item xs={12} md={8}>
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              mb: 3,
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: (theme) => `0 4px 20px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            }}
          >
            <Box sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Recent Projects
                </Typography>
                <Button
                  size="small"
                  onClick={() => navigate('/projects')}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': {
                      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  View All
                </Button>
              </Box>
              <EmptyState
                icon={FolderIcon}
                title="No projects yet"
                description="Create your first project to get started with organizing your work"
                actionLabel="Create Your First Project"
                onAction={() => navigate('/projects')}
              />
            </Box>
          </Card>

          {/* Team Activity */}
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: (theme) => `0 4px 20px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            }}
          >
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Team Activity
              </Typography>
              <EmptyState
                icon={NotificationsIcon}
                title="No activity yet"
                description="Team activity will appear here once you start collaborating"
                iconColor="info.main"
              />
            </Box>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          {/* Upcoming Deadlines */}
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              mb: 3,
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: (theme) => `0 4px 20px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            }}
          >
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Upcoming Deadlines
              </Typography>
              <EmptyState
                icon={CalendarTodayIcon}
                title="No deadlines"
                description="Your upcoming deadlines will appear here"
                iconColor="warning.main"
              />
            </Box>
          </Card>

          {/* Quick Access */}
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Quick Access
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Button
                  variant="outlined"
                  startIcon={<FolderIcon />}
                  fullWidth
                  onClick={() => navigate('/projects')}
                  sx={{
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 2,
                    py: 1.5,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateX(4px)',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  All Projects
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<TaskIcon />}
                  fullWidth
                  onClick={() => navigate('/my-tasks')}
                  sx={{
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 2,
                    py: 1.5,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateX(4px)',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  My Tasks
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<TaskIcon />}
                  fullWidth
                  onClick={() => navigate('/tasks')}
                  sx={{
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 2,
                    py: 1.5,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateX(4px)',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  All Tasks
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<TimelineIcon />}
                  fullWidth
                  onClick={() => navigate('/timeline')}
                  sx={{
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 2,
                    py: 1.5,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateX(4px)',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  Timeline View
                </Button>
              </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        onClick={() => openModal('createProject')}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          width: 64,
          height: 64,
          boxShadow: (theme) => `0 8px 24px ${alpha(theme.palette.primary.main, 0.4)}`,
          '&:hover': {
            boxShadow: (theme) => `0 12px 32px ${alpha(theme.palette.primary.main, 0.5)}`,
            transform: 'scale(1.1) rotate(90deg)',
          },
          '&:active': {
            transform: 'scale(0.95) rotate(90deg)',
          },
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <AddIcon sx={{ fontSize: 32 }} />
      </Fab>

      {/* Create Project Modal */}
      <CreateProjectModal
        open={false}
        onClose={() => {}}
        onSubmit={handleCreateProject}
      />
    </Box>
  );
}

export default DashboardPage;
