'use client';

import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Box, CircularProgress, Alert, Button } from '@mui/material';
import { apiRequest } from '@/utils/api';

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async (showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      const data = await apiRequest('/api/tasks');
      setTasks(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Could not reach API Gateway';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data automatically when the dashboard screen mounts
  useEffect(() => {
    let active = true;
    apiRequest('/api/tasks')
      .then((data) => {
        if (active) {
          setTasks(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Could not reach API Gateway');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const triggerSeed = async () => {
    try {
      await apiRequest('/api/tasks/placeholder-seed', 'POST');
      fetchTasks(true); // Refresh task metrics array instantly
    } catch {
      setError('Failed to seed testing entry data items');
    }
  };

  // Dynamically calculate live container totals based on our loaded State array elements
  const activeCount = tasks.length;
  const inProgressCount = tasks.filter(t => t.status === 'IN_PROGRESS').length;
  const completedCount = tasks.filter(t => t.status === 'DONE').length;

  const metrics = [
    { title: 'Active Sprint Tasks', count: String(activeCount), color: '#4f46e5' },
    { title: 'In Progress', count: String(inProgressCount), color: '#f59e0b' },
    { title: 'Completed Metrics', count: String(completedCount), color: '#10b981' },
  ];

  return (
    <DashboardLayout>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, letterSpacing: '-0.5px' }}>
            Welcome Back, Dev!
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Here is a LIVE overview of your current active engineering workspace tracks.
          </Typography>
        </Box>
        <Button variant="outlined" onClick={triggerSeed} sx={{ borderColor: '#374151', color: 'text.primary', '&:hover': { bgcolor: '#1e293b', borderColor: '#4f46e5' } }}>
          Seed Live Task
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          {metrics.map((metric) => (
            <Grid size={{ xs: 12, md: 4 }} key={metric.title}>
              <Paper sx={{ p: 3, bgcolor: 'background.paper', backgroundImage: 'none', borderRadius: '12px', border: '1px solid #1f2937' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  {metric.title}
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, color: metric.color }}>
                  {metric.count}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </DashboardLayout>
  );
}