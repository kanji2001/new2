import { Card, Box, Typography, IconButton, alpha, Chip } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Task } from '../../types/project';
import { TaskCheckbox } from './TaskCheckbox';
import { TaskPriority } from './TaskPriority';
import { TaskDueDate } from './TaskDueDate';
import { TaskAssignee } from './TaskAssignee';

interface TaskListItemProps {
  task: Task;
  onToggleComplete: (taskId: string, completed: boolean) => void;
  onClick?: (task: Task) => void;
  showProject?: boolean;
  projectName?: string;
}

const statusConfig: Record<Task['status'], { label: string; color: 'default' | 'info' | 'warning' | 'success' }> = {
  'todo': { label: 'To Do', color: 'default' },
  'in-progress': { label: 'In Progress', color: 'info' },
  'review': { label: 'Review', color: 'warning' },
  'done': { label: 'Done', color: 'success' },
};

export function TaskListItem({ 
  task, 
  onToggleComplete, 
  onClick,
  showProject = false,
  projectName 
}: TaskListItemProps) {
  const isCompleted = task.status === 'done';

  return (
    <Card
      elevation={0}
      onClick={() => onClick?.(task)}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        transition: 'all 0.2s ease',
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.primary.main, 0.08)}`,
          '& .task-actions': {
            opacity: 1,
          },
        },
      }}
    >
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        {/* Checkbox */}
        <TaskCheckbox
          checked={isCompleted}
          onChange={(checked) => onToggleComplete(task.id, checked)}
        />

        {/* Task Content */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                textDecoration: isCompleted ? 'line-through' : 'none',
                color: isCompleted ? 'text.secondary' : 'text.primary',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {task.title}
            </Typography>
            
            {showProject && projectName && (
              <Chip
                label={projectName}
                size="small"
                variant="outlined"
                sx={{ height: 20, fontSize: '0.7rem' }}
              />
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <TaskPriority priority={task.priority} />
            
            <Chip
              label={statusConfig[task.status].label}
              color={statusConfig[task.status].color}
              size="small"
              sx={{ height: 22, borderRadius: 1.5 }}
            />

            <TaskDueDate dueDate={task.dueDate} />

            {task.assignee && <TaskAssignee assignee={task.assignee} size={20} />}
          </Box>
        </Box>

        {/* Actions */}
        <Box
          className="task-actions"
          sx={{
            opacity: 0,
            transition: 'opacity 0.2s ease',
            display: 'flex',
            gap: 0.5,
          }}
        >
          <IconButton
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              // Handle menu
            }}
          >
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Card>
  );
}
