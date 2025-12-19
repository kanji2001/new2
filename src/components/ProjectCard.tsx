import { Box, Paper, Typography } from '@mui/material';

interface ProjectCardProps {
  title: string;
  description: string;
  status: string;
}

function ProjectCard({ title, description, status }: ProjectCardProps) {
  return (
    <Paper elevation={1} sx={{ p: 2, '&:hover': { elevation: 3 } }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {description}
      </Typography>
      <Box
        sx={{
          display: 'inline-block',
          px: 1.5,
          py: 0.5,
          borderRadius: 1,
          bgcolor: status === 'active' ? 'success.light' : 'grey.300',
          color: status === 'active' ? 'success.dark' : 'text.secondary',
        }}
      >
        <Typography variant="caption" sx={{ fontWeight: 600 }}>
          {status}
        </Typography>
      </Box>
    </Paper>
  );
}

export default ProjectCard;
