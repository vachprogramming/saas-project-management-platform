import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Box } from '@mui/material';

export default function Home() {
  const metrics = [
    { title: 'Active Sprint Tasks', count: '12', color: '#4f46e5' },
    { title: 'In Progress', count: '4', color: '#f59e0b' },
    { title: 'Completed Metrics', count: '48', color: '#10b981' },
  ];

  return (
    <DashboardLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, letterSpacing: '-0.5px' }}>
          Welcome Back, Dev!
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Here is an overview of your current active engineering workspace tracks.
        </Typography>
      </Box>

      {/* Grid Dashboard Metric Grid Framework */}
      <Grid container spacing={3}>
        {metrics.map((metric) => (
          <Grid size={{ xs: 12, md: 4 }} key={metric.title}>
            <Paper sx={{ p: 3, bgcolor: 'background.paper', backgroundImage: 'none', borderRadius: '12px', border: '1px solid #1f2937' }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase' }}>
                {metric.title}
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, color: metric.color }}>
                {metric.count}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </DashboardLayout>
  );
}