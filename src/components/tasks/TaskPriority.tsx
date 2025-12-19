import { Chip } from '@mui/material';
import { TaskPriority as Priority } from '../../types/project';

interface TaskPriorityProps {
  priority: Priority;
  size?: 'small' | 'medium';
}

const priorityConfig: Record<Priority, { label: string; color: 'default' | 'info' | 'warning' | 'error' }> = {
  low: { label: 'Low', color: 'default' },
  medium: { label: 'Medium', color: 'info' },
  high: { label: 'High', color: 'warning' },
  critical: { label: 'Critical', color: 'error' },
};

export function TaskPriority({ priority, size = 'small' }: TaskPriorityProps) {
  const config = priorityConfig[priority];
  
  return (
    <Chip
      label={config.label}
      color={config.color}
      size={size}
      sx={{
        fontWeight: 600,
        borderRadius: 1.5,
        height: size === 'small' ? 22 : 28,
      }}
    />
  );
}
