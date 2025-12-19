import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, Container } from '@mui/material';
import { Routes, Route } from 'react-router-dom';
// import { AuthBoundary } from '@planetskool/ui-components/';
// import { useAuthBoundaryHandlers } from '@planetskool/auth';
// import { theme, BACKGROUND_GRADIENTS } from '@planetskool/theme';
import { AppProviders } from './context';
import { Header } from './components/Header';
import { ModalManager } from './components/ModalManager';

// Simple theme for the app
const theme = createTheme({
  palette: {
    primary: {
      main: '#3b82f6',
    },
    secondary: {
      main: '#64748b',
    },
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
  },
});

const BACKGROUND_GRADIENTS = {
  primary: 'linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)',
};
import DashboardPage from './pages/DashboardPage';
import MyTasksPage from './pages/MyTasksPage';
import AllTasksPage from './pages/AllTasksPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import KanbanPage from './pages/KanbanPage';
import GanttPage from './pages/GanttPage';
import TimelinePage from './pages/TimelinePage';
import TeamPage from './pages/TeamPage';
import ReportsPage from './pages/ReportsPage';
import CalendarPage from './pages/CalendarPage';
import FilesPage from './pages/FilesPage';
import SettingsPage from './pages/SettingsPage';
import TimeTrackingPage from './pages/TimeTrackingPage';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

function AppContent() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: BACKGROUND_GRADIENTS.primary,
      }}
    >
      <Header />
      
      <Container maxWidth={false} sx={{ py: 4, px: 3 }}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/my-tasks" element={<MyTasksPage />} />
          <Route path="/tasks" element={<AllTasksPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/kanban" element={<KanbanPage />} />
          <Route path="/gantt" element={<GanttPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/files" element={<FilesPage />} />
          <Route path="/time-tracking" element={<TimeTrackingPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Container>
      
      {/* Centralized Modal Management - No Prop Drilling */}
      <ModalManager />
    </Box>
  );
}

function App() {
  // Authentication code commented out
  // const { authState, handleLogin, handleRegister, handleForgotPassword } = useAuthBoundaryHandlers();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {/* AuthBoundary commented out - no authentication required */}
        {/* <AuthBoundary
          appName="New Project"
          isAuthenticated={authState.isAuthenticated}
          isLoading={authState.isLoading}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onForgotPassword={handleForgotPassword}
          error={authState.error}
          backgroundGradient="linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)"
        > */}
          <AppProviders>
            <AppContent />
          </AppProviders>
        {/* </AuthBoundary> */}
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
