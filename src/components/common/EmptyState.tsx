import { Box, Typography, Button } from '@mui/material';
import { SvgIconComponent } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';

interface EmptyStateProps {
  icon: SvgIconComponent;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  iconColor?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  iconColor = 'text.disabled',
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 8,
        px: 3,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Animated Icon Background */}
      <Box
        sx={{
          position: 'relative',
          mb: 3,
        }}
      >
        {/* Pulse Animation Circle */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 100,
            height: 100,
            borderRadius: '50%',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            '@keyframes pulse': {
              '0%, 100%': {
                opacity: 1,
                transform: 'translate(-50%, -50%) scale(1)',
              },
              '50%': {
                opacity: 0.5,
                transform: 'translate(-50%, -50%) scale(1.1)',
              },
            },
          }}
        />
        {/* Icon Container */}
        <Box
          sx={{
            position: 'relative',
            width: 80,
            height: 80,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
          }}
        >
          <Icon
            sx={{
              fontSize: 40,
              color: iconColor,
            }}
          />
        </Box>
      </Box>

      {/* Text Content */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          mb: 1,
          color: 'text.primary',
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mb: 3,
          maxWidth: 400,
          lineHeight: 1.6,
        }}
      >
        {description}
      </Typography>

      {/* Action Button */}
      {actionLabel && onAction && (
        <Button
          variant="contained"
          onClick={onAction}
          size="large"
          sx={{
            px: 4,
            py: 1.5,
            fontWeight: 600,
            borderRadius: 2,
            textTransform: 'none',
            boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.25)}`,
            '&:hover': {
              boxShadow: (theme) => `0 6px 16px ${alpha(theme.palette.primary.main, 0.35)}`,
            },
          }}
        >
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}
