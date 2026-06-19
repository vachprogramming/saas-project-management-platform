'use client';

import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Card, CardContent, Button, Box, CircularProgress, IconButton, Chip, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Select, InputLabel, FormControl, Avatar } from '@mui/material';
import { ArrowBack as LeftIcon, ArrowForward as RightIcon, Refresh as RefreshIcon, Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import { apiRequest } from '@/utils/api';

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'DONE';
  assigneeName?: string;
  sprint?: string;
}

const COLUMNS: { id: Task['status']; label: string; color: string }[] = [
  { id: 'BACKLOG', label: 'Backlog', color: '#6b7280' },
  { id: 'TODO', label: 'To Do', color: '#4f46e5' },
  { id: 'IN_PROGRESS', label: 'In Progress', color: '#f59e0b' },
  { id: 'DONE', label: 'Done', color: '#10b981' },
];

// Mock database registry values mapping directly to our /team dashboard profiles
const TEAM_MEMBERS = ['Alex Mercer', 'Sophia Lin', 'Lukas Wagner'];
const SPRINTS = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Dialog/Modal State Tracking Options
  const [openModal, setOpenModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newAssignee, setNewAssignee] = useState('');
  const [newSprint, setNewSprint] = useState('');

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

  useEffect(() => {
    setTimeout(() => {
      fetchTasks();
    }, 0);
  }, []);

  const handleCreateTask = async () => {
    if (!newTitle) return;
    try {
      const payload = {
        title: newTitle,
        description: newDescription,
        status: 'TODO',
        assigneeName: newAssignee || null,
        sprint: newSprint || null
      };
      
      const createdTask = await apiRequest('/api/tasks', 'POST', payload);
      setTasks([...tasks, createdTask]); // Update component context array instantly
      
      // Close modal and reset state fields
      setOpenModal(false);
      setNewTitle(''); setNewDescription(''); setNewAssignee(''); setNewSprint('');
    } catch (err) {
      console.error('Failed to create custom task object:', err);
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    const originalTasks = [...tasks];
    setTasks(tasks.filter(t => t.id !== taskId)); // Optimistic UI removal extraction

    try {
      await apiRequest(`/api/tasks/${taskId}`, 'DELETE');
    } catch (err) {
      console.error('Failed deleting entry object, rolling fallback execution layer back:', err);
      setTasks(originalTasks);
    }
  };

  const handleMoveStatus = async (taskId: number, currentStatus: Task['status'], direction: 'FORWARD' | 'BACKWARD') => {
    const statusOrder: Task['status'][] = ['BACKLOG', 'TODO', 'IN_PROGRESS', 'DONE'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const nextIndex = direction === 'FORWARD' ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex < 0 || nextIndex >= statusOrder.length) return;
    
    const nextStatus = statusOrder[nextIndex];
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: nextStatus } : t));

    try {
      await apiRequest(`/api/tasks/${taskId}/status`, 'PATCH', { status: nextStatus });
    } catch (err) {
      console.error('Failed syncing board changes, reverting state maps.', err);
      fetchTasks();
    }
  };

  return (
    <DashboardLayout>
      {/* Board Top Header Segment Section Controls */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.5px' }}>
            Interactive Sprint Board
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Manage feature tasks, track development sprints, and assign workflow items.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, width: { xs: '100%', sm: 'auto' } }}>
          <IconButton onClick={fetchTasks} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '8px' }}>
            <RefreshIcon />
          </IconButton>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenModal(true)} sx={{ flexGrow: { xs: 1, sm: 0 } }}>
            Add New Task
          </Button>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={2}>
          {COLUMNS.map((column) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={column.id}>
              <Paper sx={{ p: 2, bgcolor: 'background.paper', borderRadius: '12px', minHeight: '75vh', border: '1px solid', borderColor: 'divider', backgroundImage: 'none' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: column.color, mr: 1.5 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{column.label}</Typography>
                  <Chip label={tasks.filter(t => t.status === column.id).length} size="small" sx={{ ml: 'auto', fontWeight: 700, fontSize: '11px', height: '20px' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {tasks
                    .filter((task) => task.status === column.id)
                    .map((task) => (
                      <Card key={task.id} sx={{ bgcolor: 'background.default', border: '1px solid', borderColor: 'divider', backgroundImage: 'none', borderRadius: '8px', boxShadow: 'none' }}>
                        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                            <Typography variant="body1" sx={{ fontWeight: 700, color: 'text.primary', pr: 1 }}>
                              {task.title}
                            </Typography>
                            {/* Task Action Deletion Utility */}
                            <IconButton size="small" onClick={() => handleDeleteTask(task.id)} sx={{ color: 'text.secondary', p: 0.5, '&:hover': { color: 'error.main' } }}>
                              <DeleteIcon fontSize="inherit" />
                            </IconButton>
                          </Box>
                          
                          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, fontSize: '13px', lineHex: '1.4' }}>
                            {task.description || 'No descriptive context provided.'}
                          </Typography>

                          {/* Extra Portfolio Properties Metadata Badges Grid Line */}
                          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                            {task.sprint && (
                              <Chip label={task.sprint} size="small" variant="outlined" color="primary" sx={{ fontSize: '11px', fontWeight: 600, height: '22px' }} />
                            )}
                            {task.assigneeName && (
                              <Chip 
                                avatar={<Avatar sx={{ fontSize: '10px !important' }}>{task.assigneeName.split(' ').map(n=>n[0]).join('')}</Avatar>} 
                                label={task.assigneeName} 
                                size="small" 
                                sx={{ fontSize: '11px', fontWeight: 600, height: '22px' }} 
                              />
                            )}
                          </Box>
                          
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                            <IconButton size="small" disabled={column.id === 'BACKLOG'} onClick={() => handleMoveStatus(task.id, task.status, 'BACKWARD')} sx={{ border: '1px solid', borderColor: 'divider' }}>
                              <LeftIcon fontSize="small" />
                            </IconButton>
                            <IconButton size="small" disabled={column.id === 'DONE'} onClick={() => handleMoveStatus(task.id, task.status, 'FORWARD')} sx={{ border: '1px solid', borderColor: 'divider' }}>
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

      {/* MODAL WINDOW DIALOG DICTIONARY COMPONENT */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Create Engineering Task</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1.5 }}>
          <TextField label="Task Summary Title" fullWidth value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required variant="outlined" sx={{ mt: 0.5 }} />
          <TextField label="Description Details" fullWidth multiline rows={3} value={newDescription} onChange={(e) => setNewDescription(e.target.value)} variant="outlined" />
          
          <FormControl fullWidth>
            <InputLabel id="assignee-select-label">Assignee Contributor</InputLabel>
            <Select labelId="assignee-select-label" value={newAssignee} label="Assignee Contributor" onChange={(e) => setNewAssignee(e.target.value)}>
              <MenuItem value=""><em>Unassigned</em></MenuItem>
              {TEAM_MEMBERS.map(m => <MenuItem key={m} value={m}>{m}</MenuItem>)}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="sprint-select-label">Target Milestones Sprint</InputLabel>
            <Select labelId="sprint-select-label" value={newSprint} label="Target Milestones Sprint" onChange={(e) => setNewSprint(e.target.value)}>
              <MenuItem value=""><em>No Milestone Track</em></MenuItem>
              {SPRINTS.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpenModal(false)}>Cancel</Button>
          <Button onClick={handleCreateTask} variant="contained" disabled={!newTitle}>Create Issue</Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}