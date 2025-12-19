import { Box, Typography } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { format, isPast, isToday, isTomorrow } from 'date-fns';

interface TaskDueDateProps {
  dueDate?: Date;
  size?: 'small' | 'medium';
}

export function TaskDueDate({ dueDate, size = 'small' }: TaskDueDateProps) {
  if (!dueDate) return null;

  const isOverdue = isPast(dueDate) && !isToday(dueDate);
  const isDueToday = isToday(dueDate);
  const isDueTomorrow = isTomorrow(dueDate);

  let displayText = format(dueDate, 'MMM d');
  let color = 'text.secondary';

  if (isDueToday) {
    displayText = 'Today';
    color = 'warning.main';
  } else if (isDueTomorrow) {
    displayText = 'Tomorrow';
    color = 'info.main';
  } else if (isOverdue) {
    displayText = `Overdue (${format(dueDate, 'MMM d')})`;
    color = 'error.main';
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        color,
      }}
    >
      <CalendarTodayIcon sx={{ fontSize: size === 'small' ? 14 : 16 }} />
      <Typography
        variant={size === 'small' ? 'caption' : 'body2'}
        sx={{ fontWeight: isOverdue || isDueToday ? 600 : 500 }}
      >
        {displayText}
      </Typography>
    </Box>
  );
}
