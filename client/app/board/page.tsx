'use client';

import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Card, CardContent, Button, Box, CircularProgress, IconButton, Chip, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Select, FormControl, InputLabel, Checkbox } from '@mui/material';
import { Refresh as RefreshIcon, Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import { apiRequest } from '@/utils/api';

interface Subtask {
  id: number;
  title: string;
  completed: boolean;
}

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'DONE';
  assigneeName?: string;
  sprint?: string;
  subtasks: Subtask[];
}

const COLUMNS: { id: Task['status']; label: string; color: string }[] = [
  { id: 'BACKLOG', label: 'Backlog', color: '#6b7280' },
  { id: 'TODO', label: 'To Do', color: '#4f46e5' },
  { id: 'IN_PROGRESS', label: 'In Progress', color: '#f59e0b' },
  { id: 'DONE', label: 'Done', color: '#10b981' },
];

const TEAM_MEMBERS = ['Alex Mercer', 'Sophia Lin', 'Lukas Wagner'];
const SPRINTS = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedSprint, setSelectedSprint] = useState('Week 1'); // NEW: Active Sprint Board filter tracker state
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newAssignee, setNewAssignee] = useState('');
  const [subtaskInputs, setSubtaskInputs] = useState<{ [key: number]: string }>({});

  const fetchTasks = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const data = await apiRequest('/api/tasks');
      setTasks(data);
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { fetchTasks(false); }, []);

  const handleCreateTask = async () => {
    if (!newTitle) return;
    try {
      const payload = { title: newTitle, description: newDescription, status: 'TODO', assigneeName: newAssignee || null, sprint: selectedSprint };
      const created = await apiRequest('/api/tasks', 'POST', payload);
      setTasks([...tasks, { ...created, subtasks: [] }]);
      setOpenModal(false);
      setNewTitle(''); setNewDescription(''); setNewAssignee('');
    } catch (err) { console.error(err); }
  };

  const handleUpdateAssignee = async (taskId: number, name: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, assigneeName: name || undefined } : t));
    await apiRequest(`/api/tasks/${taskId}/assignee`, 'PATCH', { assigneeName: name || null });
  };

  const handleAddSubtask = async (taskId: number) => {
    const text = subtaskInputs[taskId];
    if (!text) return;
    const updatedTask = await apiRequest(`/api/tasks/${taskId}/subtasks`, 'POST', { title: text });
    setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));
    setSubtaskInputs({ ...subtaskInputs, [taskId]: '' });
  };

  // NEW: Operational handle function to toggle subtask checkmark values dynamically
  const handleToggleSubtask = async (taskId: number, subtaskId: number, currentCompleted: boolean) => {
    const targetValue = !currentCompleted;

    // Optimistic client array layout mutation update block
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          subtasks: t.subtasks.map(st => st.id === subtaskId ? { ...st, completed: targetValue } : st)
        };
      }
      return t;
    }));

    try {
      await apiRequest(`/api/tasks/subtasks/${subtaskId}`, 'PATCH', { completed: targetValue });
    } catch (err) {
      console.error('Failed toggling database subtask state mapping, reverting values:', err);
      fetchTasks();
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    setTasks(tasks.filter(t => t.id !== taskId));
    await apiRequest(`/api/tasks/${taskId}`, 'DELETE');
  };

  const handleDragStart = (e: React.DragEvent, taskId: number) => {
    e.dataTransfer.setData('text/plain', taskId.toString());
  };

  const handleDrop = async (e: React.DragEvent, targetStatus: Task['status']) => {
    e.preventDefault();
    const taskIdStr = e.dataTransfer.getData('text/plain');
    if (!taskIdStr) return;
    const taskId = Number(taskIdStr);

    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: targetStatus } : t));
    await apiRequest(`/api/tasks/${taskId}/status`, 'PATCH', { status: targetStatus });
  };

  // Filter dynamic dataset array elements matching our active dropdown timeline selection
  const filteredTasks = tasks.filter(t => t.sprint === selectedSprint);

  return (
    <DashboardLayout>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Sprint Board</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>Manage context lifecycles, assignments, and subtask tracking bounds.</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', width: { xs: '100%', sm: 'auto' }, justifyContent: 'flex-end' }}>
          {/* NEW: SPRINT BOARD HORIZON FILTER SELECTION DROPDOWN */}
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel id="board-sprint-label">Active Sprint</InputLabel>
            <Select labelId="board-sprint-label" value={selectedSprint} label="Active Sprint" onChange={(e) => setSelectedSprint(e.target.value)} sx={{ fontWeight: 700 }}>
              {SPRINTS.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </Select>
          </FormControl>

          <IconButton onClick={() => fetchTasks()} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '8px' }}><RefreshIcon /></IconButton>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenModal(true)}>Add Task</Button>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={2}>
          {COLUMNS.map((column) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={column.id} onDragOver={(e) => e.preventDefault()} onDrop={(e) => handleDrop(e, column.id)}>
              <Paper sx={{ p: 2, bgcolor: 'background.paper', borderRadius: '12px', minHeight: '75vh', border: '1px solid', borderColor: 'divider', backgroundImage: 'none' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: column.color, mr: 1.5 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{column.label}</Typography>
                  <Chip label={filteredTasks.filter(t => t.status === column.id).length} size="small" sx={{ ml: 'auto', fontWeight: 700 }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {filteredTasks.filter(t => t.status === column.id).map((task) => (
                    <Card key={task.id} draggable onDragStart={(e) => handleDragStart(e, task.id)} sx={{ bgcolor: 'background.default', border: '1px solid', borderColor: 'divider', boxShadow: 'none', cursor: 'grab' }}>
                      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                          <Typography variant="body1" sx={{ fontWeight: 700 }}>{task.title}</Typography>
                          <IconButton size="small" onClick={() => handleDeleteTask(task.id)} sx={{ '&:hover': { color: 'error.main' } }}><DeleteIcon fontSize="inherit" /></IconButton>
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '13px', mb: 1.5 }}>{task.description}</Typography>

                        {/* SUBTASK INTERACTIVE LIVE LIST CHECKBOX MATRIX */}
                        {task.subtasks && task.subtasks.length > 0 && (
                          <Box sx={{ mt: 1, mb: 1.5, display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                            {task.subtasks.map(st => (
                              <Box key={st.id} sx={{ display: 'flex', alignItems: 'center', ml: -1 }}>
                                <Checkbox 
                                  size="small" 
                                  checked={st.completed} 
                                  onChange={() => handleToggleSubtask(task.id, st.id, st.completed)} // NEW: Real functional toggle handler assignment bind
                                />
                                <Typography variant="caption" sx={{ color: st.completed ? 'text.secondary' : 'text.primary', textDecoration: st.completed ? 'line-through' : 'none', fontWeight: 500 }}>
                                  {st.title}
                                </Typography>
                              </Box>
                            ))}
                          </Box>
                        )}

                        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                          <TextField size="small" placeholder="Add subtask..." variant="standard" value={subtaskInputs[task.id] || ''} onChange={(e) => setSubtaskInputs({ ...subtaskInputs, [task.id]: e.target.value })} sx={{ fontSize: '12px' }} />
                          <IconButton size="small" onClick={() => handleAddSubtask(task.id)} color="primary"><AddIcon fontSize="inherit" /></IconButton>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                          <Chip label={selectedSprint} size="small" variant="outlined" color="primary" sx={{ fontSize: '10px', height: '20px', fontWeight: 600 }} />
                          
                          <Select
                            variant="standard"
                            value={task.assigneeName || ''}
                            onChange={(e) => handleUpdateAssignee(task.id, e.target.value)}
                            displayEmpty
                            sx={{ fontSize: '12px', color: 'text.secondary', minWidth: '90px', '&:before, &:after': { display: 'none' } }}
                          >
                            <MenuItem value=""><em>Unassigned</em></MenuItem>
                            {TEAM_MEMBERS.map(m => <MenuItem key={m} value={m} sx={{ fontSize: '12px' }}>{m}</MenuItem>)}
                          </Select>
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

      <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Create Sprint Task</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1.5 }}>
          <TextField label="Task Summary Title" fullWidth value={newTitle} onChange={(e) => setNewTitle(e.target.value)} variant="outlined" sx={{ mt: 0.5 }} />
          <TextField label="Description Details" fullWidth multiline rows={2} value={newDescription} onChange={(e) => setNewDescription(e.target.value)} variant="outlined" />
          <Select value={newAssignee} displayEmpty onChange={(e) => setNewAssignee(e.target.value)} variant="outlined" fullWidth>
            <MenuItem value=""><em>Select Assignee (Optional)</em></MenuItem>
            {TEAM_MEMBERS.map(m => <MenuItem key={m} value={m}>{m}</MenuItem>)}
          </Select>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpenModal(false)}>Cancel</Button>
          <Button onClick={handleCreateTask} variant="contained" disabled={!newTitle}>Create Issue</Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}