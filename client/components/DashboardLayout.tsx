'use client'; // Instructs Next.js that this component executes client-side interaction

import React from 'react';
import Link from 'next/link';
import { Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, CssBaseline } from '@mui/material';
import { Dashboard as DashboardIcon, Assignment as TaskIcon, Settings as SettingsIcon, Group as TeamIcon } from '@mui/icons-material';

const drawerWidth = 240;

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const menuItems = [
    { text: 'Overview', icon: <DashboardIcon />, path: '/' },
    { text: 'My Tasks', icon: <TaskIcon />, path: '/board' },
    { text: 'Team Members', icon: <TeamIcon />, path: '#' },
    { text: 'Workspace Settings', icon: <SettingsIcon />, path: '#' },
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      
      {/* Top Header Bar */}
      <AppBar position="fixed" sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px`, backgroundImage: 'none', bgcolor: 'background.paper', borderBottom: '1px solid #1f2937', boxShadow: 'none' }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ color: 'text.primary', fontWeight: 600 }}>
            TUM Core Dev Workspace
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Static Left Sidebar Navigation */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', bgcolor: 'background.default', borderRight: '1px solid #1f2937' },
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main', letterSpacing: '-0.5px' }}>
            SaaS Platform
          </Typography>
        </Toolbar>
        <Divider sx={{ borderColor: '#1f2937' }} />
        <Box sx={{ overflow: 'auto', mt: 2 }}>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <Link href={item.path} passHref style={{ textDecoration: 'none', color: 'inherit', width: '100%' }}>
                  <ListItemButton sx={{ mx: 1, borderRadius: '8px', '&:hover': { bgcolor: '#1e293b' } }}>
                    <ListItemIcon sx={{ color: 'text.secondary', minWidth: '40px' }}>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} slotProps={{ primary: { sx: { fontSize: '14px', fontWeight: 500 } } }} />
                  </ListItemButton>
                </Link>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Inner Main Viewport View Container */}
      <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default', p: 4, minHeight: '100vh', color: 'text.primary' }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}