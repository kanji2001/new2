import { Box, CircularProgress, Typography, alpha, keyframes } from '@mui/material';

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

interface LoadingStateProps {
  message?: string;
  size?: number;
  fullScreen?: boolean;
}

export function LoadingState({ message = 'Loading...', size = 48, fullScreen = false }: LoadingStateProps) {
  const content = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        ...(fullScreen && {
          minHeight: '100vh',
          width: '100%',
        }),
        ...(!fullScreen && {
          py: 8,
        }),
      }}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: `${float} 3s ease-in-out infinite`,
        }}
      >
        {/* Outer glow circle */}
        <Box
          sx={{
            position: 'absolute',
            width: size * 1.8,
            height: size * 1.8,
            borderRadius: '50%',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
            animation: `${pulse} 2s ease-in-out infinite`,
          }}
        />
        
        {/* Middle circle */}
        <Box
          sx={{
            position: 'absolute',
            width: size * 1.4,
            height: size * 1.4,
            borderRadius: '50%',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
            animation: `${pulse} 2s ease-in-out infinite 0.3s`,
          }}
        />

        {/* Spinner */}
        <CircularProgress
          size={size}
          thickness={4}
          sx={{
            color: 'primary.main',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            },
          }}
        />
      </Box>

      {message && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            fontWeight: 500,
            animation: `${pulse} 2s ease-in-out infinite`,
          }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );

  if (fullScreen) {
    return (
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bgcolor: 'background.default',
          zIndex: 9999,
        }}
      >
        {content}
      </Box>
    );
  }

  return content;
}
