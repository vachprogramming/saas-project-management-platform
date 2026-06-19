'use client';

import React, { useState } from 'react';
import { Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, IconButton, CssBaseline } from '@mui/material';
import { Dashboard as DashboardIcon, Assignment as TaskIcon, Settings as SettingsIcon, Group as TeamIcon, Menu as MenuIcon } from '@mui/icons-material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const drawerWidth = 260;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { text: 'Overview', icon: <DashboardIcon />, path: '/' },
    { text: 'My Tasks', icon: <TaskIcon />, path: '/board' },
    { text: 'Team Members', icon: <TeamIcon />, path: '/team' },
    { text: 'Workspace Settings', icon: <SettingsIcon />, path: '/settings' },
  ];

  const drawerContent = (
    <Box sx={{ height: '100%', bgcolor: 'background.paper', px: 1.5 }}>
      <Toolbar sx={{ px: '8px !important' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', letterSpacing: '-0.5px' }}>
          PROJECT.Y
        </Typography>
      </Toolbar>
      <Divider sx={{ opacity: 0.1, mb: 2 }} />
      <List>
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <Link href={item.path} passHref style={{ textDecoration: 'none', color: 'inherit', width: '100%' }}>
                <ListItemButton sx={{ borderRadius: '8px', bgcolor: isActive ? 'action.selected' : 'transparent', color: isActive ? 'primary.main' : 'text.secondary', '&:hover': { bgcolor: 'action.hover' } }}>
                  <ListItemIcon sx={{ color: isActive ? 'primary.main' : 'text.secondary', minWidth: '40px' }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} slotProps={{ primary: { sx: { fontSize: '14px', fontWeight: isActive ? 700 : 500 } } }} />
                </ListItemButton>
              </Link>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <CssBaseline />
      
      <AppBar position="fixed" sx={{ width: { md: `calc(100% - ${drawerWidth}px)` }, ml: { md: `${drawerWidth}px` }, backgroundImage: 'none', bgcolor: 'background.default', borderBottom: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 2, display: { md: 'none' }, color: 'text.primary' }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
            TUM Core Workspace
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        {/* Mobile Drawer Slide-out Container */}
        <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', md: 'none' }, [`& .MuiDrawer-paper`]: { width: drawerWidth, borderRight: '1px solid', borderColor: 'divider' } }}>
          {drawerContent}
        </Drawer>
        {/* Desktop Fixed Drawer Sidebar Container */}
        <Drawer variant="permanent" open sx={{ display: { xs: 'none', md: 'block' }, [`& .MuiDrawer-paper`]: { width: drawerWidth, borderRight: '1px solid', borderColor: 'divider' } }}>
          {drawerContent}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 4 }, width: { md: `calc(100% - ${drawerWidth}px)` }, transition: 'background-color 0.3s' }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}