import { Avatar, Box, Typography, Tooltip } from '@mui/material';
import { TeamMember } from '../../types/project';

interface TaskAssigneeProps {
  assignee?: TeamMember;
  size?: number;
  showName?: boolean;
}

export function TaskAssignee({ assignee, size = 24, showName = false }: TaskAssigneeProps) {
  if (!assignee) return null;

  const avatarElement = (
    <Avatar
      alt={assignee.name}
      src={assignee.avatar}
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.5,
        bgcolor: 'primary.main',
        border: '2px solid',
        borderColor: 'background.paper',
      }}
    >
      {assignee.name.charAt(0).toUpperCase()}
    </Avatar>
  );

  if (showName) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {avatarElement}
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {assignee.name}
        </Typography>
      </Box>
    );
  }

  return (
    <Tooltip title={assignee.name} arrow>
      {avatarElement}
    </Tooltip>
  );
}
