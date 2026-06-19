'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Paper, Box, Switch, Divider, FormControlLabel, TextField, Button, Alert } from '@mui/material';
import { useColorMode } from '@/context/ColorModeContext';
import { useTheme } from '@mui/material/styles';

export default function SettingsPage() {
  const theme = useTheme();
  const { toggleColorMode } = useColorMode();
  const [workspaceName, setWorkspaceName] = useState('TUM Core Dev Workspace');
  const [saved, setSaved] = useState(false);

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: '600px', mx: 'auto' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.5px' }}>
          Workspace Settings
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          Manage your interface preferences and core instance global values.
        </Typography>

        {saved && <Alert severity="success" sx={{ mb: 3 }}>Settings updated successfully!</Alert>}

        <Paper sx={{ p: 4, border: '1px solid', borderColor: 'divider', backgroundImage: 'none', borderRadius: '12px' }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Appearance Configurations</Typography>
          <FormControlLabel
            control={<Switch checked={theme.palette.mode === 'dark'} onChange={toggleColorMode} color="primary" />}
            label={theme.palette.mode === 'dark' ? 'Dark Premium Mode Enabled' : 'Light Standard Mode Enabled'}
            sx={{ mb: 2, display: 'block' }}
          />
          
          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Workspace Meta Data</Typography>
          <TextField fullWidth label="Organization Name" value={workspaceName} onChange={(e) => setWorkspaceName(e.target.value)} variant="outlined" sx={{ mb: 3 }} />
          
          <Button variant="contained" color="primary" size="large" onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2500); }} sx={{ px: 4 }}>
            Save Changes
          </Button>
        </Paper>
      </Box>
    </DashboardLayout>
  );
}