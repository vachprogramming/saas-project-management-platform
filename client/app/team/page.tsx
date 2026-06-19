'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Avatar, Box, Chip, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

interface Member {
  id: number;
  name: string;
  role: string;
  email: string;
  status: 'Active' | 'Away' | 'On Leave';
  avatarColor: string;
}

export default function TeamPage() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');

  const [members, setMembers] = useState<Member[]>(
    [
      { id: 1, name: 'Alex Mercer', role: 'Lead Architect', email: 'alex@tum.de', status: 'Active', avatarColor: '#6366f1' },
      { id: 2, name: 'Sophia Lin', role: 'Frontend Engineer', email: 'sophia@tum.de', status: 'Active', avatarColor: '#10b981' },
      { id: 3, name: 'Lukas Wagner', role: 'Backend Dev', email: 'lukas@tum.de', status: 'Away', avatarColor: '#f59e0b' },
    ]
  );

  const handleAddMember = () => {
    if (!name || !role || !email) return;
    const newMember: Member = {
      id: Date.now(),
      name,
      role,
      email,
      status: 'Active',
      avatarColor: '#ec4899'
    };
    setMembers([...members, newMember]);
    setOpen(false);
    setName(''); setRole(''); setEmail('');
  };

  return (
    <DashboardLayout>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.5px' }}>
            Collaboration Team
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Manage permission properties and track active engineering contributors.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)} sx={{ width: { xs: '100%', sm: 'auto' } }}>
          Invite Member
        </Button>
      </Box>

      <Grid container spacing={3}>
        {members.map((member) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={member.id}>
            <Paper sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '12px', backgroundImage: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
              <Avatar sx={{ bgcolor: member.avatarColor, width: 56, height: 56, mb: 2, fontSize: '20px', fontWeight: 700 }}>
                {member.name.split(' ').map(n => n[0]).join('')}
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{member.name}</Typography>
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, mb: 0.5 }}>{member.role}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', mb: 2 }}>{member.email}</Typography>
              
              <Chip label={member.status} size="small" color={member.status === 'Active' ? 'success' : 'warning'} sx={{ fontWeight: 600 }} />
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Invite Member Dialog Window modal */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Invite Workspace Contributor</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField label="Full Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} sx={{ mt: 1 }} />
          <TextField label="Engineering Role" fullWidth value={role} onChange={(e) => setRole(e.target.value)} />
          <TextField label="Email Address" type="email" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleAddMember} variant="contained">Add Contributor</Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}