'use client';

import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Card, CardContent, Button, Box, CircularProgress, IconButton } from '@mui/material';
import { ArrowBack as LeftIcon, ArrowForward as RightIcon, Refresh as RefreshIcon } from '@mui/icons-material';
import { apiRequest } from '@/utils/api';

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'DONE';
}

const COLUMNS: { id: Task['status']; label: string; color: string }[] = [
  { id: 'BACKLOG', label: 'Backlog', color: '#6b7280' },
  { id: 'TODO', label: 'To Do', color: '#4f46e5' },
  { id: 'IN_PROGRESS', label: 'In Progress', color: '#f59e0b' },
  { id: 'DONE', label: 'Done', color: '#10b981' },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await apiRequest('/api/tasks');
      setTasks(data);
    } catch (err) {
      console.error('Error fetching board states:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMoveStatus = async (taskId: number, currentStatus: Task['status'], direction: 'FORWARD' | 'BACKWARD') => {
    const statusOrder: Task['status'][] = ['BACKLOG', 'TODO', 'IN_PROGRESS', 'DONE'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    
    let nextIndex = direction === 'FORWARD' ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex < 0 || nextIndex >= statusOrder.length) return; // Boundary validation block
    
    const nextStatus = statusOrder[nextIndex];

    // Optimistic UI state adjustment pattern (Immediate screen refresh)
    const originalTasks = [...tasks];
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: nextStatus } : t));

    try {
      await apiRequest(`/api/tasks/${taskId}/status`, 'PATCH', { status: nextStatus });
    } catch (err) {
      console.error('Failed syncing state mutation to database, rolling back:', err);
      setTasks(originalTasks); // Fallback configuration recovery block
    }
  };

  return (
    <DashboardLayout>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, letterSpacing: '-0.5px' }}>
            Interactive Sprint Board
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Manage engineering features across execution tracks.
          </Typography>
        </Box>
        <IconButton onClick={fetchTasks} color="primary" sx={{ border: '1px solid #1f2937', borderRadius: '8px' }}>
          <RefreshIcon />
        </IconButton>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={2}>
          {COLUMNS.map((column) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={column.id}>
              {/* Column Canvas Wrapper */}
              <Paper sx={{ p: 2, bgcolor: '#0f172a', borderRadius: '12px', minHeight: '70vh', border: '1px solid #1f2937' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: column.color, mr: 1.5 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    {column.label}
                  </Typography>
                  <Typography variant="body2" sx={{ ml: 'auto', bgcolor: '#1e293b', px: 1, py: 0.2, borderRadius: '4px', fontWeight: 600, color: 'text.secondary' }}>
                    {tasks.filter(t => t.status === column.id).length}
                  </Typography>
                </Box>

                {/* Iterate through items categorized explicitly for this lane selection */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {tasks
                    .filter((task) => task.status === column.id)
                    .map((task) => (
                      <Card key={task.id} sx={{ bgcolor: 'background.paper', border: '1px solid #1f2937', backgroundImage: 'none', borderRadius: '8px' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                          <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5, color: 'text.primary' }}>
                            {task.title}
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, fontSize: '13px' }}>
                            {task.description || 'No description provided.'}
                          </Typography>
                          
                          {/* Interaction controls mapped onto panel baselines */}
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                            <IconButton size="small" disabled={column.id === 'BACKLOG'} onClick={() => handleMoveStatus(task.id, task.status, 'BACKWARD')} sx={{ border: '1px solid #1f2937', color: 'text.secondary' }}>
                              <LeftIcon fontSize="small" />
                            </IconButton>
                            <IconButton size="small" disabled={column.id === 'DONE'} onClick={() => handleMoveStatus(task.id, task.status, 'FORWARD')} sx={{ border: '1px solid #1f2937', color: 'text.secondary' }}>
                              <RightIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </DashboardLayout>
  );
}