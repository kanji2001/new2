import { Box, Typography, Grid, Card, Tabs, Tab, Button, alpha } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import TodayIcon from '@mui/icons-material/Today';
import UpcomingIcon from '@mui/icons-material/EventNote';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Task } from '../types/project';
import { TaskListItem } from '../components/tasks/TaskListItem';
import { EmptyState } from '../components/common/EmptyState';
import { CreateTaskModal } from '../components/modals/CreateTaskModal';
import { useTasks } from '../context/TaskContext';
import { useUI } from '../context/UIContext';

type TabValue = 'today' | 'upcoming' | 'overdue' | 'completed';

function MyTasksPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabValue>('today');
  const { getTodayTasks, getUpcomingTasks, getOverdueTasks, getTasksByStatus, toggleTaskComplete, createTask } = useTasks();
  const { openModal } = useUI();

  const handleToggleComplete = async (taskId: string, completed: boolean) => {
    try {
      await toggleTaskComplete(taskId, completed);
    } catch (error) {
      console.error('Failed to toggle task:', error);
    }
  };

  const handleTaskClick = (task: Task) => {
    openModal('editTask', task);
  };

  const handleCreateTask = async (task: Partial<Task>) => {
    try {
      await createTask(task);
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  // Get filtered tasks from context
  const todayTasks = getTodayTasks();
  const upcomingTasks = getUpcomingTasks();
  const overdueTasks = getOverdueTasks();
  const completedTasks = getTasksByStatus('done');

  const getTasksForTab = (tab: TabValue): Task[] => {
    switch (tab) {
      case 'today':
        return todayTasks;
      case 'upcoming':
        return upcomingTasks;
      case 'overdue':
        return overdueTasks;
      case 'completed':
        return completedTasks;
      default:
        return [];
    }
  };

  const currentTasks = getTasksForTab(activeTab);

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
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
              My Tasks
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
              Manage your personal tasks and deadlines
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/tasks')}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 3,
              }}
            >
              View All Tasks
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => openModal('createTask')}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 3,
                boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
              }}
            >
              New Task
            </Button>
          </Box>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={2}>
          <Grid item xs={6} sm={3}>
            <Card
              elevation={0}
              sx={{
                p: 2,
                border: '1px solid',
                borderColor: activeTab === 'today' ? 'primary.main' : 'divider',
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                },
              }}
              onClick={() => setActiveTab('today')}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <TodayIcon sx={{ color: 'warning.main' }} />
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {todayTasks.length}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Due Today
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={6} sm={3}>
            <Card
              elevation={0}
              sx={{
                p: 2,
                border: '1px solid',
                borderColor: activeTab === 'upcoming' ? 'primary.main' : 'divider',
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                },
              }}
              onClick={() => setActiveTab('upcoming')}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <UpcomingIcon sx={{ color: 'info.main' }} />
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {upcomingTasks.length}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Upcoming
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={6} sm={3}>
            <Card
              elevation={0}
              sx={{
                p: 2,
                border: '1px solid',
                borderColor: activeTab === 'overdue' ? 'primary.main' : 'divider',
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                },
              }}
              onClick={() => setActiveTab('overdue')}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <WarningIcon sx={{ color: 'error.main' }} />
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {overdueTasks.length}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Overdue
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={6} sm={3}>
            <Card
              elevation={0}
              sx={{
                p: 2,
                border: '1px solid',
                borderColor: activeTab === 'completed' ? 'primary.main' : 'divider',
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  transform: 'translateY(-2px)',
                },
              }}
              onClick={() => setActiveTab('completed')}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <CheckCircleIcon sx={{ color: 'success.main' }} />
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {completedTasks.length}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Completed
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Tabs */}
      <Box sx={{ mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(_, value) => setActiveTab(value)}
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '1rem',
            },
          }}
        >
          <Tab label="Today" value="today" />
          <Tab label="Upcoming" value="upcoming" />
          <Tab label="Overdue" value="overdue" />
          <Tab label="Completed" value="completed" />
        </Tabs>
      </Box>

      {/* Task List */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {currentTasks.length === 0 ? (
          <EmptyState
            icon={activeTab === 'today' ? TodayIcon : activeTab === 'upcoming' ? UpcomingIcon : activeTab === 'overdue' ? WarningIcon : CheckCircleIcon}
            title={`No ${activeTab} tasks`}
            description={`You don't have any ${activeTab} tasks at the moment`}
            iconColor={
              activeTab === 'today' ? 'warning.main' :
              activeTab === 'upcoming' ? 'info.main' :
              activeTab === 'overdue' ? 'error.main' :
              'success.main'
            }
          />
        ) : (
          currentTasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onClick={handleTaskClick}
              showProject
              projectName="Website Redesign"
            />
          ))
        )}
      </Box>

      {/* Create Task Modal */}
      <CreateTaskModal
        open={false}
        onClose={() => {}}
        onSave={handleCreateTask}
      />
    </Box>
  );
}

export default MyTasksPage;
