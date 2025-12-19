import { Card, Box, Typography, Chip, LinearProgress, AvatarGroup, Avatar, IconButton, alpha } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FolderIcon from '@mui/icons-material/Folder';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

interface ProjectCardProps {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
  dueDate?: string;
  tasksCompleted: number;
  totalTasks: number;
  teamMembers?: Array<{ name: string; avatar?: string }>;
  onClick?: () => void;
}

const statusConfig = {
  active: { label: 'Active', color: 'success' as const },
  completed: { label: 'Completed', color: 'default' as const },
  'on-hold': { label: 'On Hold', color: 'warning' as const },
};

export function ProjectCard({
  name,
  description,
  status,
  progress,
  dueDate,
  tasksCompleted,
  totalTasks,
  teamMembers = [],
  onClick,
}: ProjectCardProps) {
  return (
    <Card
      elevation={0}
      onClick={onClick}
      sx={{
        height: '100%',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'visible',
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-4px)',
          boxShadow: (theme) => `
            0 8px 24px ${alpha(theme.palette.primary.main, 0.12)},
            0 0 0 1px ${alpha(theme.palette.primary.main, 0.08)}
          `,
          '& .project-card-icon': {
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            transform: 'scale(1.1) rotate(-5deg)',
          },
          '& .project-card-actions': {
            opacity: 1,
          },
        },
        // Top accent removed to avoid visible border on hover
      }}
    >
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Box
            className="project-card-icon"
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              color: 'primary.main',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <FolderIcon sx={{ fontSize: 28 }} />
          </Box>
          <Box
            className="project-card-actions"
            sx={{
              opacity: 0,
              transition: 'opacity 0.2s ease',
            }}
          >
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                // Handle menu
              }}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                },
              }}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Project Info */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              minHeight: '2.5em',
            }}
          >
            {description}
          </Typography>
          <Chip
            label={statusConfig[status].label}
            color={statusConfig[status].color}
            size="small"
            sx={{ fontWeight: 600, borderRadius: 1.5 }}
          />
        </Box>

        {/* Progress */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Progress
            </Typography>
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
              {progress}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
                bgcolor: 'primary.main',
              },
            }}
          />
        </Box>

        {/* Footer Stats */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            {dueDate && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CalendarTodayIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary">
                  {dueDate}
                </Typography>
              </Box>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <TaskAltIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {tasksCompleted}/{totalTasks}
              </Typography>
            </Box>
          </Box>
          {teamMembers.length > 0 && (
            <AvatarGroup
              max={3}
              sx={{
                '& .MuiAvatar-root': {
                  width: 24,
                  height: 24,
                  fontSize: 12,
                  border: '2px solid',
                  borderColor: 'background.paper',
                },
              }}
            >
              {teamMembers.map((member, index) => (
                <Avatar
                  key={index}
                  alt={member.name}
                  src={member.avatar}
                  sx={{ bgcolor: 'primary.main' }}
                >
                  {member.name.charAt(0).toUpperCase()}
                </Avatar>
              ))}
            </AvatarGroup>
          )}
        </Box>
      </Box>
    </Card>
  );
}
