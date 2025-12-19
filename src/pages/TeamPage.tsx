import { Box, Typography, Card, Avatar, Chip, Button, Grid, IconButton, alpha } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EmailIcon from '@mui/icons-material/Email';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { TeamMember, UserRole } from '../types/project';

const roleConfig: Record<UserRole, { label: string; color: any }> = {
  owner: { label: 'Owner', color: 'error' },
  admin: { label: 'Admin', color: 'warning' },
  member: { label: 'Member', color: 'primary' },
  viewer: { label: 'Viewer', color: 'default' },
};

function TeamPage() {
  const teamMembers: TeamMember[] = [];

  return (
    <Box sx={{ pb: 4 }}>
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          pb: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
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
            Team Members
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
            Manage your project team and permissions
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
          }}
        >
          Invite Member
        </Button>
      </Box>

      {/* Team Grid */}
      <Grid container spacing={3}>
        {teamMembers.map((member) => (
          <Grid item xs={12} sm={6} md={4} key={member.id}>
            <Card
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                p: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  boxShadow: (theme) => `0 4px 12px ${alpha(theme.palette.primary.main, 0.08)}`,
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: 'primary.main',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                  }}
                >
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </Avatar>
                <IconButton size="small">
                  <MoreVertIcon />
                </IconButton>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                {member.name}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
                <EmailIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {member.email}
                </Typography>
              </Box>

              <Chip
                label={roleConfig[member.role].label}
                color={roleConfig[member.role].color}
                size="small"
                sx={{ fontWeight: 600, borderRadius: 1.5 }}
              />
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default TeamPage;
