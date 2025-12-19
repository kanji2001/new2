import { useState, MouseEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Tabs, Tab, alpha } from '@mui/material';
import {
  AppHeader,
  ProfileMenu,
  AppsMenu,
  NotificationPanel,
  type Notification,
} from '@planetskool/ui-components/';
import { useAuth } from '@planetskool/auth';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import ViewKanbanIcon from '@mui/icons-material/ViewKanban';
import TimelineIcon from '@mui/icons-material/Timeline';
import GroupIcon from '@mui/icons-material/Group';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AssignmentIcon from '@mui/icons-material/Assignment';

export function Header() {
  const { authState, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Menu anchor states
  const [notificationAnchor, setNotificationAnchor] = useState<HTMLElement | null>(null);
  const [appsAnchor, setAppsAnchor] = useState<HTMLElement | null>(null);
  const [profileAnchor, setProfileAnchor] = useState<HTMLElement | null>(null);

  // Navigation tabs
  const navTabs = [
    { label: 'Dashboard', path: '/', icon: DashboardIcon },
    { label: 'My Tasks', path: '/my-tasks', icon: AssignmentIcon },
    { label: 'Projects', path: '/projects', icon: FolderIcon },
    { label: 'Kanban', path: '/kanban', icon: ViewKanbanIcon },
    { label: 'Timeline', path: '/timeline', icon: TimelineIcon },
    { label: 'Team', path: '/team', icon: GroupIcon },
    { label: 'Reports', path: '/reports', icon: AssessmentIcon },
  ];

  const activeTab = navTabs.findIndex(tab => tab.path === location.pathname);
  const currentTab = activeTab >= 0 ? activeTab : 0;

  // Hide navigation tabs on Gantt page
  const hideNavTabs = location.pathname === '/gantt';

  // Mock notifications
  const mockNotifications: Notification[] = [];

  // User info
  const userName = authState.user?.email || '';
  const displayName = authState.user?.name || '';
  const userInitial = displayName ? displayName.charAt(0).toUpperCase() : userName.charAt(0).toUpperCase();
  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  // Menu handlers
  const handleOpenNotifications = (event: MouseEvent<HTMLElement>) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleCloseNotifications = () => {
    setNotificationAnchor(null);
  };

  const handleOpenApps = (event: MouseEvent<HTMLElement>) => {
    setAppsAnchor(event.currentTarget);
  };

  const handleCloseApps = () => {
    setAppsAnchor(null);
  };

  const handleOpenProfile = (event: MouseEvent<HTMLElement>) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleCloseProfile = () => {
    setProfileAnchor(null);
  };

  const handleLogout = async () => {
    await logout();
    handleCloseProfile();
  };

  const handleViewProfile = () => {
    console.log('View profile');
    handleCloseProfile();
  };

  const handleSelectApp = (appId: string) => {
    console.log('Navigate to app:', appId);
    handleCloseApps();
  };

  return (
    <>
      <AppHeader
        userInitial={userInitial}
        notificationCount={unreadCount}
        onOpenNotificationPanel={handleOpenNotifications}
        onOpenAppsMenu={handleOpenApps}
        onOpenProfileMenu={handleOpenProfile}
      />
      
      {/* Navigation Tabs */}
      {!hideNavTabs && (
        <Box
          sx={{
            bgcolor: 'background.paper',
            borderBottom: '1px solid',
            borderColor: 'divider',
            px: 3,
          }}
        >
          <Tabs
            value={currentTab}
            onChange={(_, newValue) => navigate(navTabs[newValue].path)}
            sx={{
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                minHeight: 56,
                fontSize: '0.95rem',
                '&:hover': {
                  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
                },
              },
            }}
          >
            {navTabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <Tab
                  key={index}
                  label={tab.label}
                  icon={<Icon sx={{ fontSize: 20 }} />}
                  iconPosition="start"
                />
              );
            })}
          </Tabs>
        </Box>
      )}

      <ProfileMenu
        anchorEl={profileAnchor}
        open={Boolean(profileAnchor)}
        onClose={handleCloseProfile}
        displayName={displayName}
        userName={userName}
        userInitial={userInitial}
        isLogoutDisabled={authState.isLoading}
        onViewProfile={handleViewProfile}
        onLogout={handleLogout}
      />

      <AppsMenu
        anchorEl={appsAnchor}
        open={Boolean(appsAnchor)}
        onClose={handleCloseApps}
        onSelectApp={handleSelectApp}
      />

      <NotificationPanel
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={handleCloseNotifications}
        notifications={mockNotifications}
      />
    </>
  );
}
