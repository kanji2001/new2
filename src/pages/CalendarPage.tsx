import { Box, Typography, Card } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { EmptyState } from '../components/common/EmptyState';

function CalendarPage() {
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
          Calendar View
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          View tasks and deadlines in calendar format
        </Typography>
      </Box>

      {/* Calendar Content */}
      <Card
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
        }}
      >
        <EmptyState
          icon={CalendarMonthIcon}
          title="Calendar view coming soon"
          description="View and manage your project timeline with an interactive calendar"
          iconColor="warning.main"
        />
      </Card>
    </Box>
  );
}

export default CalendarPage;
