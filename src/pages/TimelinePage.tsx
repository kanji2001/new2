import { Box, Typography, Card, IconButton, alpha } from '@mui/material';
import { useState } from 'react';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ViewTimelineIcon from '@mui/icons-material/ViewTimeline';
import { EmptyState } from '../components/common/EmptyState';

type TimeUnit = 'EON' | 'ERA' | 'PERIOD' | 'EPOCH' | 'AGE' | 'CHRON' | 'MILLI' | 'MICRO' | 'NANO';

const timeUnits: TimeUnit[] = ['EON', 'ERA', 'PERIOD', 'EPOCH', 'AGE', 'CHRON', 'MILLI', 'MICRO', 'NANO'];

function TimelinePage() {
  const [zoomLevel, setZoomLevel] = useState<TimeUnit>('EPOCH');
  const [isPlaying, setIsPlaying] = useState(false);

  const handleZoomIn = () => {
    const currentIndex = timeUnits.indexOf(zoomLevel);
    if (currentIndex < timeUnits.length - 1) {
      setZoomLevel(timeUnits[currentIndex + 1]);
    }
  };

  const handleZoomOut = () => {
    const currentIndex = timeUnits.indexOf(zoomLevel);
    if (currentIndex > 0) {
      setZoomLevel(timeUnits[currentIndex - 1]);
    }
  };

  const handleReset = () => {
    setZoomLevel('EPOCH');
    setIsPlaying(false);
  };

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          pb: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                mb: 1,
                background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Timeline View
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
              Visualize your project timeline and milestones
            </Typography>
          </Box>
        </Box>

        {/* Timeline Controls */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Zoom Controls */}
          <Box
            sx={{
              display: 'flex',
              gap: 1,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              p: 0.5,
            }}
          >
            <IconButton
              size="small"
              onClick={handleZoomOut}
              disabled={timeUnits.indexOf(zoomLevel) === 0}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                },
              }}
            >
              <ZoomOutIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={handleZoomIn}
              disabled={timeUnits.indexOf(zoomLevel) === timeUnits.length - 1}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                },
              }}
            >
              <ZoomInIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={handleReset}
              sx={{
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                  color: 'primary.main',
                },
              }}
            >
              <RestartAltIcon />
            </IconButton>
          </Box>

          {/* Play/Pause */}
          <IconButton
            onClick={() => setIsPlaying(!isPlaying)}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              '&:hover': {
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                borderColor: 'primary.main',
              },
            }}
          >
            {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>

          {/* Zoom Level Display */}
          <Box
            sx={{
              px: 2,
              py: 1,
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              color: 'primary.main',
              borderRadius: 2,
              fontWeight: 600,
              fontSize: '0.875rem',
            }}
          >
            Zoom: {zoomLevel}
          </Box>

          {/* Time Unit Grid */}
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', flex: 1 }}>
            {timeUnits.map((unit) => (
              <Box
                key={unit}
                onClick={() => setZoomLevel(unit)}
                sx={{
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1.5,
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  border: '2px solid',
                  borderColor: zoomLevel === unit ? 'primary.main' : 'divider',
                  bgcolor: zoomLevel === unit
                    ? (theme) => alpha(theme.palette.primary.main, 0.12)
                    : 'transparent',
                  color: zoomLevel === unit ? 'primary.main' : 'text.secondary',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {unit}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Timeline Content */}
      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <EmptyState
          icon={ViewTimelineIcon}
          title="No timeline data available"
          description="Your project timeline will appear here once you create projects and add milestones"
          actionLabel="Go to Projects"
          onAction={() => window.location.href = '/projects'}
        />
      </Card>
    </Box>
  );
}

export default TimelinePage;
