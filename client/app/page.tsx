'use client';

import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Box, CircularProgress, Alert, Button, TextField, MenuItem, Select, FormControl, InputLabel, Card, CardContent, Avatar, Chip } from '@mui/material';
import { Add as AddIcon, Speed as SpeedIcon, DoneAll as DoneIcon, AssignmentInd as AssigneeIcon } from '@mui/icons-material';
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
  status: string;
  sprint: string;
  assigneeName?: string;
  subtasks: Subtask[];
}

const SPRINTS = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
const TEAM_MEMBERS = ['Alex Mercer', 'Sophia Lin', 'Lukas Wagner'];

export default function OverviewDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedSprint, setSelectedSprint] = useState('Week 1');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Quick Inline insertion inputs state bounds
  const [inlineTitle, setInlineTitle] = useState('');
  const [inlineAssignee, setInlineAssignee] = useState('');

  const fetchTasks = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const data = await apiRequest('/api/tasks');
      setTasks(data);
    } catch { setError('Could not communicate with standard API Gateway networks.'); } 
    finally { setLoading(false); }
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { fetchTasks(false); }, []);

  const handleCreateInlineTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineTitle) return;

    try {
      const payload = { title: inlineTitle, description: 'Created inline via Sprint Planning hub.', status: 'TODO', sprint: selectedSprint, assigneeName: inlineAssignee || null };
      const created = await apiRequest('/api/tasks', 'POST', payload);
      setTasks([...tasks, { ...created, subtasks: [] }]);
      setInlineTitle(''); setInlineAssignee('');
    } catch (err) { console.error(err); }
  };

  // Compute metrics relative to the currently active sprint horizon scope
  const sprintTasks = tasks.filter(t => t.sprint === selectedSprint);
  const completedSprintTasks = sprintTasks.filter(t => t.status === 'DONE').length;
  const inProgressSprintTasks = sprintTasks.filter(t => t.status === 'IN_PROGRESS').length;

  return (
    <DashboardLayout>
      {/* Title Segment Wrapper Context banner */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, letterSpacing: '-0.5px' }}>Sprint Planning Hub</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>Track deliverables and assign items directly into localized cycles.</Typography>
        </Box>
        
        {/* SPRINT SELECTOR HORIZON COMPONENT SWITCH TRACK */}
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel id="sprint-hub-label">Active Horizon</InputLabel>
          <Select labelId="sprint-hub-label" value={selectedSprint} label="Active Horizon" onChange={(e) => setSelectedSprint(e.target.value)} sx={{ fontWeight: 700 }}>
            {SPRINTS.map(s => <MenuItem key={s} value={s} sx={{ fontWeight: 600 }}>{s} Schedule</MenuItem>)}
          </Select>
        </FormControl>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={3}>
          
          {/* SPRINT ANALYTICAL METRICS SCORECARD MATRICES */}
          <Grid size={{ xs: 12, sm: 4 }}>
            <Paper sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '12px', backgroundImage: 'none', display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'action.selected', color: 'primary.main' }}><SpeedIcon /></Avatar>
              <Box><Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>SPRINT VELOCITY</Typography><Typography variant="h5" sx={{ fontWeight: 800 }}>{sprintTasks.length} Assigned</Typography></Box>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Paper sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '12px', backgroundImage: 'none', display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'action.selected', color: 'warning.main' }}><SpeedIcon /></Avatar>
              <Box><Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>IN PROGRESS TRACKS</Typography><Typography variant="h5" sx={{ fontWeight: 800 }}>{inProgressSprintTasks} Active</Typography></Box>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Paper sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '12px', backgroundImage: 'none', display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ bgcolor: 'action.selected', color: 'success.main' }}><DoneIcon /></Avatar>
              <Box><Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>COMPLETED RUNS</Typography><Typography variant="h5" sx={{ fontWeight: 800 }}>{completedSprintTasks} Issues</Typography></Box>
            </Paper>
          </Grid>

          {/* INLINE EXPEDITED QUICK-TASK CREATION INTAKE BLOCK ROW FORM */}
          <Grid size={{ xs: 12 }}>
            <Paper component="form" onSubmit={handleCreateInlineTask} sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: '12px', backgroundImage: 'none', display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', bgcolor: 'background.paper' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, minWidth: '120px' }}>Quick-Add Issue:</Typography>
              <TextField size="small" placeholder="What needs to be done next?" value={inlineTitle} onChange={(e) => setInlineTitle(e.target.value)} required sx={{ flexGrow: 1, minWidth: '200px' }} />
              <Select size="small" value={inlineAssignee} displayEmpty onChange={(e) => setInlineAssignee(e.target.value)} sx={{ minWidth: 160 }}>
                <MenuItem value=""><em>Unassigned</em></MenuItem>
                {TEAM_MEMBERS.map(m => <MenuItem key={m} value={m}>{m}</MenuItem>)}
              </Select>
              <Button type="submit" variant="contained" startIcon={<AddIcon />} disabled={!inlineTitle} sx={{ px: 3 }}>Inject Task</Button>
            </Paper>
          </Grid>

          {/* DRILL DOWN FOCUS LIST FOR SEGMENTED ITEMS FOR THIS SPECIFIC TIMELINE SPRINT */}
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Sprint Backlog Registry ({sprintTasks.length})</Typography>
            {sprintTasks.length === 0 ? (
              <Paper sx={{ p: 4, textAlignment: 'center', border: '1px dashed', borderColor: 'divider', borderRadius: '12px', backgroundImage: 'none', display: 'flex', justifyContent: 'center' }}>
                <Typography color="text.secondary" sx={{ fontWeight: 500 }}>No item blocks pinned to this active layout tracking sprint configuration boundary yet.</Typography>
              </Paper>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {sprintTasks.map(task => (
                  <Card key={task.id} sx={{ border: '1px solid', borderColor: 'divider', backgroundImage: 'none', boxShadow: 'none' }}>
                    <CardContent sx={{ p: 2, '&:last-child': { pb: 2 }, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{task.title}</Typography>
                        <Typography variant="caption" color="text.secondary">Status Context Lane: <strong>{task.status}</strong></Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Chip avatar={<AssigneeIcon />} label={task.assigneeName || 'Unassigned Core Profile'} variant={task.assigneeName ? 'filled' : 'outlined'} size="small" sx={{ fontWeight: 600 }} />
                        <Chip label={`${task.subtasks?.length || 0} Subtasks`} size="small" color="primary" variant="outlined" sx={{ fontWeight: 700, fontSize: '11px' }} />
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Grid>

        </Grid>
      )}
    </DashboardLayout>
  );
}