import { Card, Box, Typography, IconButton, Chip, Checkbox, Avatar, alpha } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import CommentIcon from '@mui/icons-material/Comment';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { Task, TaskStatus, TaskPriority } from '../../types/project';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string) => void;
}

const statusConfig: Record<TaskStatus, { label: string; color: any }> = {
  todo: { label: 'To Do', color: 'default' },
  'in-progress': { label: 'In Progress', color: 'info' },
  review: { label: 'Review', color: 'warning' },
  done: { label: 'Done', color: 'success' },
};

const priorityConfig: Record<TaskPriority, { label: string; color: any }> = {
  low: { label: 'Low', color: 'default' },
  medium: { label: 'Medium', color: 'info' },
  high: { label: 'High', color: 'warning' },
  critical: { label: 'Critical', color: 'error' },
};

export function TaskCard({ task, onEdit, onDelete, onToggleComplete }: TaskCardProps) {
  const isCompleted = task.status === 'done';

  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1.5,
        mb: 1,
        ml: 5,
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'success.main',
          boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.success.main, 0.08)}`,
        },
      }}
    >
      <Box sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        {/* Checkbox */}
        <Checkbox
          checked={isCompleted}
          onChange={() => onToggleComplete(task.id)}
          size="small"
          sx={{
            '&.Mui-checked': {
              color: 'success.main',
            },
          }}
        />

        {/* Task Info */}
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                textDecoration: isCompleted ? 'line-through' : 'none',
                color: isCompleted ? 'text.secondary' : 'text.primary',
              }}
            >
              {task.title}
            </Typography>
            <Chip
              label={priorityConfig[task.priority].label}
              color={priorityConfig[task.priority].color}
              size="small"
              sx={{ height: 18, fontSize: '0.65rem', fontWeight: 600, borderRadius: 1 }}
            />
            <Chip
              label={statusConfig[task.status].label}
              color={statusConfig[task.status].color}
              size="small"
              variant="outlined"
              sx={{ height: 18, fontSize: '0.65rem', fontWeight: 600, borderRadius: 1 }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Assignee */}
            {task.assignee && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Avatar
                  sx={{ width: 20, height: 20, fontSize: '0.65rem', bgcolor: 'primary.main' }}
                  src={task.assignee.avatar}
                >
                  {task.assignee.name.charAt(0)}
                </Avatar>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: 'text.secondary' }}>
                  {task.assignee.name}
                </Typography>
              </Box>
            )}

            {/* Due Date */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CalendarTodayIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
              <Typography variant="caption" sx={{ fontSize: '0.7rem', color: 'text.secondary' }}>
                {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Not set'}
              </Typography>
            </Box>

            {/* Comments */}
            {task.comments && task.comments.length > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CommentIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: 'text.secondary' }}>
                  {task.comments.length}
                </Typography>
              </Box>
            )}

            {/* Attachments */}
            {task.attachments && task.attachments.length > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AttachFileIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: 'text.secondary' }}>
                  {task.attachments.length}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <IconButton
            size="small"
            onClick={() => onEdit(task)}
            sx={{
              '&:hover': {
                bgcolor: (theme) => alpha(theme.palette.success.main, 0.08),
                color: 'success.main',
              },
            }}
          >
            <EditIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onDelete(task.id)}
            sx={{
              '&:hover': {
                bgcolor: (theme) => alpha(theme.palette.error.main, 0.08),
                color: 'error.main',
              },
            }}
          >
            <DeleteIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Box>
      </Box>
    </Card>
  );
}
