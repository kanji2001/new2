import { Card, Box, Typography, IconButton, Chip, LinearProgress, Collapse, alpha } from '@mui/material';
import { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import { SubModule, ModuleStatus } from '../../types/project';

interface SubModuleCardProps {
  subModule: SubModule;
  onEdit: (subModule: SubModule) => void;
  onDelete: (subModuleId: string) => void;
  onAddTask: (subModuleId: string) => void;
  children?: React.ReactNode;
}

const statusConfig: Record<ModuleStatus, { label: string; color: any }> = {
  'not-started': { label: 'Not Started', color: 'default' },
  'in-progress': { label: 'In Progress', color: 'primary' },
  completed: { label: 'Completed', color: 'success' },
};

export function SubModuleCard({ subModule, onEdit, onDelete, onAddTask, children }: SubModuleCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        mb: 1.5,
        ml: 3,
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: 'info.main',
          boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.info.main, 0.08)}`,
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: (theme) => alpha(theme.palette.info.main, 0.12),
                color: 'info.main',
              }}
            >
              <FolderOpenIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                {subModule.name}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Chip
                  label={subModule.status ? statusConfig[subModule.status].label : 'Not Started'}
                  color={subModule.status ? statusConfig[subModule.status].color : 'default'}
                  size="small"
                  sx={{ fontWeight: 600, borderRadius: 1.5, height: 20, fontSize: '0.7rem' }}
                />
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                  {subModule.tasks?.length || 0} tasks
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton
              size="small"
              onClick={() => onAddTask(subModule.id)}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.success.main, 0.08),
                  color: 'success.main',
                },
              }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => onEdit(subModule)}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.info.main, 0.08),
                  color: 'info.main',
                },
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => onDelete(subModule.id)}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.error.main, 0.08),
                  color: 'error.main',
                },
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => setExpanded(!expanded)}
              sx={{
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
              }}
            >
              <ExpandMoreIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        {/* Progress */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
              Progress
            </Typography>
            <Typography variant="caption" color="info.main" sx={{ fontWeight: 700, fontSize: '0.7rem' }}>
              {subModule.progress}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={subModule.progress}
            color="info"
            sx={{
              height: 4,
              borderRadius: 2,
              bgcolor: (theme) => alpha(theme.palette.info.main, 0.08),
              '& .MuiLinearProgress-bar': {
                borderRadius: 2,
              },
            }}
          />
        </Box>
      </Box>

      {/* Tasks */}
      <Collapse in={expanded}>
        <Box
          sx={{
            bgcolor: (theme) => alpha(theme.palette.info.main, 0.02),
            borderTop: '1px solid',
            borderColor: 'divider',
            p: 1.5,
          }}
        >
          {children}
        </Box>
      </Collapse>
    </Card>
  );
}
