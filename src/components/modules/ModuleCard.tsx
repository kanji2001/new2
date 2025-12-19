import { Card, Box, Typography, IconButton, Chip, LinearProgress, Collapse, alpha } from '@mui/material';
import { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import { Module, ModuleStatus } from '../../types/project';

interface ModuleCardProps {
  module: Module;
  onEdit: (module: Module) => void;
  onDelete: (moduleId: string) => void;
  onAddSubModule: (moduleId: string) => void;
  children?: React.ReactNode;
}

const statusConfig: Record<ModuleStatus, { label: string; color: any }> = {
  'not-started': { label: 'Not Started', color: 'default' },
  'in-progress': { label: 'In Progress', color: 'primary' },
  completed: { label: 'Completed', color: 'success' },
};

export function ModuleCard({ module, onEdit, onDelete, onAddSubModule, children }: ModuleCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        mb: 2,
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.08)}`,
        },
      }}
    >
      <Box sx={{ p: 2.5 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
                color: 'primary.main',
              }}
            >
              <AccountTreeIcon />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                {module.name}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Chip
                  label={module.status ? statusConfig[module.status].label : 'Not Started'}
                  color={module.status ? statusConfig[module.status].color : 'default'}
                  size="small"
                  sx={{ fontWeight: 600, borderRadius: 1.5, height: 24 }}
                />
                <Typography variant="caption" color="text.secondary">
                  {module.subModules?.length || 0} sub-modules
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton
              size="small"
              onClick={() => onAddSubModule(module.id)}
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
              onClick={() => onEdit(module)}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                },
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => onDelete(module.id)}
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

        {/* Description */}
        {module.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {module.description}
          </Typography>
        )}

        {/* Progress */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Progress
            </Typography>
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
              {module.progress}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={module.progress}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
              },
            }}
          />
        </Box>

        {/* Dates */}
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Start: {module.startDate ? new Date(module.startDate).toLocaleDateString() : 'Not set'}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              End: {module.dueDate ? new Date(module.dueDate).toLocaleDateString() : 'Not set'}
            </Typography>
          </Box>
          {module.lead && (
            <Box>
              <Typography variant="caption" color="text.secondary">
                Lead: {module.lead.name}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      {/* Sub-modules */}
      <Collapse in={expanded}>
        <Box
          sx={{
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.02),
            borderTop: '1px solid',
            borderColor: 'divider',
            p: 2,
          }}
        >
          {children}
        </Box>
      </Collapse>
    </Card>
  );
}
