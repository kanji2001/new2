import { useState, MouseEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Box, Tabs, Tab, alpha, AppBar, Toolbar, Typography, IconButton, Avatar, Menu, MenuItem } from '@mui/material';
// Authentication imports commented out
// import {
//   AppHeader,
//   ProfileMenu,
//   AppsMenu,
//   NotificationPanel,
//   type Notification,
// } from '@planetskool/ui-components/';
// import { useAuth } from '@planetskool/auth';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import ViewKanbanIcon from '@mui/icons-material/ViewKanban';
import TimelineIcon from '@mui/icons-material/Timeline';
import GroupIcon from '@mui/icons-material/Group';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export function Header() {
  // Authentication code commented out
  // const { authState, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Menu anchor states
  // const [notificationAnchor, setNotificationAnchor] = useState<HTMLElement | null>(null);
  // const [appsAnchor, setAppsAnchor] = useState<HTMLElement | null>(null);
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

  // Mock notifications commented out
  // const mockNotifications: Notification[] = [];

  // User info - using mock data since auth is commented out
  const userName = 'user@example.com';
  const displayName = 'User';
  const userInitial = 'U';
  // const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  // Menu handlers
  // const handleOpenNotifications = (event: MouseEvent<HTMLElement>) => {
  //   setNotificationAnchor(event.currentTarget);
  // };

  // const handleCloseNotifications = () => {
  //   setNotificationAnchor(null);
  // };

  // const handleOpenApps = (event: MouseEvent<HTMLElement>) => {
  //   setAppsAnchor(event.currentTarget);
  // };

  // const handleCloseApps = () => {
  //   setAppsAnchor(null);
  // };

  const handleOpenProfile = (event: MouseEvent<HTMLElement>) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleCloseProfile = () => {
    setProfileAnchor(null);
  };

  const handleLogout = () => {
    // Logout commented out - no authentication
    console.log('Logout clicked (authentication disabled)');
    handleCloseProfile();
  };

  const handleViewProfile = () => {
    console.log('View profile');
    handleCloseProfile();
  };

  // const handleSelectApp = (appId: string) => {
  //   console.log('Navigate to app:', appId);
  //   handleCloseApps();
  // };

  return (
    <>
      {/* Simple AppBar header - AppHeader from @planetskool/ui-components commented out */}
      <AppBar position="static" elevation={0} sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, color: 'text.primary' }}>
            New Project
          </Typography>
          <IconButton
            size="large"
            edge="end"
            onClick={handleOpenProfile}
            sx={{ ml: 2 }}
          >
            <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
              {userInitial}
            </Avatar>
          </IconButton>
        </Toolbar>
      </AppBar>
      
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

      {/* Simple Profile Menu - ProfileMenu from @planetskool/ui-components commented out */}
      <Menu
        anchorEl={profileAnchor}
        open={Boolean(profileAnchor)}
        onClose={handleCloseProfile}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem onClick={handleViewProfile}>
          <AccountCircleIcon sx={{ mr: 1 }} />
          View Profile
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          Logout
        </MenuItem>
      </Menu>

      {/* AppsMenu and NotificationPanel commented out */}
      {/* <AppsMenu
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
      /> */}
    </>
  );
}
