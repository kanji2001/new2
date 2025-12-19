import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Chip,
  IconButton,
  Menu,
  Checkbox,
  FormControlLabel,
  alpha,
  Divider,
} from '@mui/material';
import { useState, useEffect } from 'react';
import AddIcon from '@mui/icons-material/Add';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import SearchIcon from '@mui/icons-material/Search';
import { Task, TaskPriority, TaskStatus } from '../types/project';
import { TaskListItem } from '../components/tasks/TaskListItem';
import { EditTaskModal } from '../components/modals/EditTaskModal';
import { DeleteConfirmationModal } from '../components/modals/DeleteConfirmationModal';
import { EmptyState } from '../components/common/EmptyState';
import { CreateTaskModal } from '../components/modals/CreateTaskModal';
import AssignmentIcon from '@mui/icons-material/Assignment';

type ViewMode = 'list' | 'grid';
type SortBy = 'dueDate' | 'priority' | 'status' | 'title';

function AllTasksPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortBy, setSortBy] = useState<SortBy>('dueDate');
  const [searchQuery, setSearchQuery] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [filterAnchor, setFilterAnchor] = useState<null | HTMLElement>(null);
  
  // Filters
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<TaskStatus[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<TaskPriority[]>([]);
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);

  // load tasks from localStore if available, otherwise initialize with mock data
  const [tasks, setTasks] = useState<Task[]>([]);

  const mockTasks: Task[] = [
    {
      id: '1',
      subModuleId: '1',
      title: 'Design homepage mockup',
      description: 'Create initial design for homepage',
      status: 'in-progress',
      priority: 'high',
      assigneeId: '1',
      assignee: { id: '1', name: 'John Doe', email: 'john@example.com', role: 'member' },
      dueDate: new Date(),
      startDate: new Date(),
      estimatedHours: 8,
      actualHours: 4,
      progress: 50,
      dependencies: [],
      labels: ['design', 'ui'],
      attachments: [],
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      subModuleId: '1',
      title: 'API Integration',
      description: 'Integrate REST API endpoints',
      status: 'todo',
      priority: 'medium',
      assigneeId: '2',
      assignee: { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'member' },
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      startDate: new Date(),
      estimatedHours: 6,
      actualHours: 0,
      progress: 0,
      dependencies: [],
      labels: ['backend'],
      attachments: [],
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      subModuleId: '2',
      title: 'Fix login bug',
      description: 'Users cannot login with email',
      status: 'review',
      priority: 'critical',
      assigneeId: '1',
      assignee: { id: '1', name: 'John Doe', email: 'john@example.com', role: 'member' },
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      startDate: new Date(),
      estimatedHours: 2,
      actualHours: 1.5,
      progress: 90,
      dependencies: [],
      labels: ['bug', 'auth'],
      attachments: [],
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '4',
      subModuleId: '3',
      title: 'Write unit tests',
      description: 'Add test coverage for authentication module',
      status: 'done',
      priority: 'low',
      assigneeId: '3',
      assignee: { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'member' },
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      startDate: new Date(),
      estimatedHours: 4,
      actualHours: 5,
      progress: 100,
      dependencies: [],
      labels: ['testing'],
      attachments: [],
      comments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  useEffect(() => {
    import('../services/localStore').then(({ localStore }) => {
      const stored = localStore.getTasks();
      if (stored && stored.length > 0) setTasks(stored);
      else {
        // seed
        localStore.saveTasks(mockTasks);
        setTasks(mockTasks);
      }
    });
  }, []);

  const handleToggleComplete = (taskId: string, completed: boolean) => {
    import('../services/localStore').then(({ localStore }) => {
      const updated = localStore.updateTask(taskId, { status: completed ? 'done' : 'todo', progress: completed ? 100 : 0 });
      if (updated) setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
    });
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setEditModalOpen(true);
  };

  const handleCreateTask = (task: Partial<Task>) => {
    import('../services/localStore').then(({ localStore }) => {
      const newTask: Task = {
        id: String(Date.now()),
        subModuleId: task.subModuleId || '0',
        title: task.title || 'Untitled',
        description: task.description || '',
        status: (task.status as Task['status']) || 'todo',
        priority: (task.priority as Task['priority']) || 'medium',
        assigneeId: task.assigneeId,
        dueDate: task.dueDate,
        startDate: task.startDate,
        estimatedHours: task.estimatedHours,
        actualHours: task.actualHours,
        progress: task.progress ?? 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as Task;
      localStore.createTask(newTask);
      setTasks((prev) => [newTask, ...prev]);
      setCreateModalOpen(false);
    });
  };

  const handleSaveTask = (task: Task) => {
    import('../services/localStore').then(({ localStore }) => {
      const updated = localStore.updateTask(task.id, task as Partial<Task>);
      if (updated) setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    });
  };

  const handleDeleteTaskConfirm = () => {
    if (!selectedTask) return;
    import('../services/localStore').then(({ localStore }) => {
      localStore.deleteTask(selectedTask.id);
      setTasks((prev) => prev.filter((t) => t.id !== selectedTask.id));
      setDeleteModalOpen(false);
      setEditModalOpen(false);
      setSelectedTask(null);
    });
  };

  const handleToggleFilter = (
    filterType: 'projects' | 'statuses' | 'priorities' | 'assignees',
    value: string
  ) => {
    switch (filterType) {
      case 'projects':
        setSelectedProjects((prev) =>
          prev.includes(value) ? prev.filter((p) => p !== value) : [...prev, value]
        );
        break;
      case 'statuses':
        setSelectedStatuses((prev) =>
          prev.includes(value as TaskStatus)
            ? prev.filter((s) => s !== value)
            : [...prev, value as TaskStatus]
        );
        break;
      case 'priorities':
        setSelectedPriorities((prev) =>
          prev.includes(value as TaskPriority)
            ? prev.filter((p) => p !== value)
            : [...prev, value as TaskPriority]
        );
        break;
      case 'assignees':
        setSelectedAssignees((prev) =>
          prev.includes(value) ? prev.filter((a) => a !== value) : [...prev, value]
        );
        break;
    }
  };

  const clearFilters = () => {
    setSelectedProjects([]);
    setSelectedStatuses([]);
    setSelectedPriorities([]);
    setSelectedAssignees([]);
  };

  const filteredTasks = tasks.filter((task) => {
    // Search filter
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Status filter
    if (selectedStatuses.length > 0 && !selectedStatuses.includes(task.status)) {
      return false;
    }
    // Priority filter
    if (selectedPriorities.length > 0 && !selectedPriorities.includes(task.priority)) {
      return false;
    }
    // Assignee filter
    if (selectedAssignees.length > 0 && !selectedAssignees.includes(task.assigneeId || '')) {
      return false;
    }
    return true;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case 'dueDate':
        return (a.dueDate?.getTime() || 0) - (b.dueDate?.getTime() || 0);
      case 'priority': {
        const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      case 'status': {
        const statusOrder = { todo: 0, 'in-progress': 1, review: 2, done: 3 };
        return statusOrder[a.status] - statusOrder[b.status];
      }
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const activeFilterCount =
    selectedProjects.length +
    selectedStatuses.length +
    selectedPriorities.length +
    selectedAssignees.length;

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, pb: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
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
              All Tasks
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
              View and manage all tasks across projects
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setCreateModalOpen(true)}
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

        {/* Toolbar */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Search */}
          <TextField
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            sx={{ minWidth: 300 }}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
          />

          {/* Sort */}
          <TextField
            select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            size="small"
            sx={{ minWidth: 150 }}
            InputProps={{
              startAdornment: <SortIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
          >
            <MenuItem value="dueDate">Due Date</MenuItem>
            <MenuItem value="priority">Priority</MenuItem>
            <MenuItem value="status">Status</MenuItem>
            <MenuItem value="title">Title</MenuItem>
          </TextField>

          {/* Filter Button */}
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            onClick={(e) => setFilterAnchor(e.currentTarget)}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              ...(activeFilterCount > 0 && {
                borderColor: 'primary.main',
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              }),
            }}
          >
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </Button>

          <Box sx={{ flexGrow: 1 }} />

          {/* View Mode Toggle */}
          <Box sx={{ display: 'flex', gap: 0.5, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
            <IconButton
              size="small"
              onClick={() => setViewMode('list')}
              sx={{
                borderRadius: 1,
                ...(viewMode === 'list' && {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                  color: 'primary.main',
                }),
              }}
            >
              <ViewListIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setViewMode('grid')}
              sx={{
                borderRadius: 1,
                ...(viewMode === 'grid' && {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                  color: 'primary.main',
                }),
              }}
            >
              <ViewModuleIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Active Filters:
            </Typography>
            {selectedStatuses.map((status) => (
              <Chip
                key={status}
                label={status}
                size="small"
                onDelete={() => handleToggleFilter('statuses', status)}
              />
            ))}
            {selectedPriorities.map((priority) => (
              <Chip
                key={priority}
                label={priority}
                size="small"
                onDelete={() => handleToggleFilter('priorities', priority)}
              />
            ))}
            <Button size="small" onClick={clearFilters} sx={{ textTransform: 'none', ml: 1 }}>
              Clear All
            </Button>
          </Box>
        )}
      </Box>

      <EditTaskModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        task={selectedTask}
        onSave={(t) => {
          handleSaveTask(t);
          setEditModalOpen(false);
        }}
      />

      <DeleteConfirmationModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Task"
        description="Are you sure you want to delete this task? This action cannot be undone."
        onConfirm={handleDeleteTaskConfirm}
      />

      {/* Filter Menu */}
      <Menu
        anchorEl={filterAnchor}
        open={Boolean(filterAnchor)}
        onClose={() => setFilterAnchor(null)}
        PaperProps={{
          sx: { width: 320, p: 2 },
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          Status
        </Typography>
        {['todo', 'in-progress', 'review', 'done'].map((status) => (
          <FormControlLabel
            key={status}
            control={
              <Checkbox
                checked={selectedStatuses.includes(status as TaskStatus)}
                onChange={() => handleToggleFilter('statuses', status)}
                size="small"
              />
            }
            label={status}
            sx={{ display: 'block', mb: 0.5 }}
          />
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          Priority
        </Typography>
        {['low', 'medium', 'high', 'critical'].map((priority) => (
          <FormControlLabel
            key={priority}
            control={
              <Checkbox
                checked={selectedPriorities.includes(priority as TaskPriority)}
                onChange={() => handleToggleFilter('priorities', priority)}
                size="small"
              />
            }
            label={priority}
            sx={{ display: 'block', mb: 0.5 }}
          />
        ))}
      </Menu>

      {/* Task List/Grid */}
      {sortedTasks.length === 0 ? (
        <EmptyState
          icon={AssignmentIcon}
          title="No tasks found"
          description={
            activeFilterCount > 0
              ? 'Try adjusting your filters'
              : searchQuery
              ? 'No tasks match your search'
              : 'Create your first task to get started'
          }
          iconColor="primary.main"
        />
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {sortedTasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onClick={handleTaskClick}
              showProject
              projectName="Website Redesign"
            />
          ))}
        </Box>
      )}

      {/* Create Task Modal */}
      <CreateTaskModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSave={handleCreateTask}
      />
    </Box>
  );
}

export default AllTasksPage;
