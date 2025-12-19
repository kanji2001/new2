import { Box, Typography, Button } from '@mui/material';
import { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
}

export function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3,
      }}
    >
      <Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            mb: subtitle ? 0.5 : 0,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && (
        <Button
          variant={action.icon ? 'contained' : 'text'}
          onClick={action.onClick}
          startIcon={action.icon}
          sx={{
            fontWeight: 600,
            textTransform: 'none',
            ...(action.icon && {
              px: 3,
              py: 1,
              borderRadius: 2,
            }),
          }}
        >
          {action.label}
        </Button>
      )}
    </Box>
  );
}
