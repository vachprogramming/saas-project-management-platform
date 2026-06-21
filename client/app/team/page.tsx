'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Typography, Grid, Paper, Avatar, Box, Chip, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';

interface Member {
  id: number;
  name: string;
  role: string;
  email: string;
  status: 'Active' | 'Away' | 'On Leave';
  avatarColor: string;
}

export default function TeamPage() {
  const [openInviteModal, setOpenInviteModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  
  // Creation form boundary hooks
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');

  // NEW: Selected member modification model tracking states
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editStatus, setEditStatus] = useState<'Active' | 'Away' | 'On Leave'>('Active');

  const [members, setMembers] = useState<Member[]>([
    { id: 1, name: 'Alex Mercer', role: 'Lead Architect', email: 'alex@tum.de', status: 'Active', avatarColor: '#6366f1' },
    { id: 2, name: 'Sophia Lin', role: 'Frontend Engineer', email: 'sophia@tum.de', status: 'Active', avatarColor: '#10b981' },
    { id: 3, name: 'Lukas Wagner', role: 'Backend Dev', email: 'lukas@tum.de', status: 'Away', avatarColor: '#f59e0b' },
  ]);

  const handleAddMember = () => {
    if (!name || !role || !email) return;
    const newMember: Member = { id: Date.now(), name, role, email, status: 'Active', avatarColor: '#ec4899' };
    setMembers([...members, newMember]);
    setOpenInviteModal(false);
    setName(''); setRole(''); setEmail('');
  };

  // NEW: Launch modification tracking form context mapping values out onto standard bounds variables
  const handleOpenEditModal = (member: Member) => {
    setSelectedMember(member);
    setEditName(member.name);
    setEditRole(member.role);
    setEditEmail(member.email);
    setEditStatus(member.status);
    setOpenEditModal(true);
  };

  // NEW: Persist field modifications directly inside the target member array index matching target IDs
  const handleSaveEdit = () => {
    if (!selectedMember) return;
    setMembers(members.map(m => m.id === selectedMember.id 
      ? { ...m, name: editName, role: editRole, email: editEmail, status: editStatus } 
      : m
    ));
    setOpenEditModal(false);
    setSelectedMember(null);
  };

  // NEW: Operational array extraction cleanup logic mapping
  const handleDeleteMember = (memberId: number) => {
    setMembers(members.filter(m => m.id !== memberId));
  };

  return (
    <DashboardLayout>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.5px' }}>Collaboration Team</Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>Modify member identity records, update profile metrics, or manage configuration keys.</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenInviteModal(true)} sx={{ width: { xs: '100%', sm: 'auto' } }}>
          Invite Member
        </Button>
      </Box>

      <Grid container spacing={3}>
        {members.map((member) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={member.id}>
            <Paper sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '12px', backgroundImage: 'none', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              
              {/* NEW: TOP CONTROL BOUND ACTIONS AREA FOR EDIT / DELETE SCALES */}
              <Box sx={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 0.5 }}>
                <IconButton size="small" onClick={() => handleOpenEditModal(member)} sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}><EditIcon fontSize="inherit" /></IconButton>
                <IconButton size="small" onClick={() => handleDeleteMember(member.id)} sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}><DeleteIcon fontSize="inherit" /></IconButton>
              </Box>

              <Avatar sx={{ bgcolor: member.avatarColor, width: 56, height: 56, mb: 2, fontSize: '20px', fontWeight: 700 }}>
                {member.name.split(' ').map(n => n[0]).join('')}
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{member.name}</Typography>
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, mb: 0.5 }}>{member.role}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', mb: 2 }}>{member.email}</Typography>
              <Chip label={member.status} size="small" color={member.status === 'Active' ? 'success' : member.status === 'Away' ? 'warning' : 'default'} sx={{ fontWeight: 600 }} />
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* INVITE CONTRIBUTOR DIALOG DICTIONARY MODAL */}
      <Dialog open={openInviteModal} onClose={() => setOpenInviteModal(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Invite Workspace Contributor</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField label="Full Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} sx={{ mt: 1 }} />
          <TextField label="Engineering Role" fullWidth value={role} onChange={(e) => setRole(e.target.value)} />
          <TextField label="Email Address" type="email" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpenInviteModal(false)}>Cancel</Button>
          <Button onClick={handleAddMember} variant="contained">Add Contributor</Button>
        </DialogActions>
      </Dialog>

      {/* NEW: DYNAMIC RE-EDITING ACTION PANEL CONTAINER FORM MODAL */}
      <Dialog open={openEditModal} onClose={() => setOpenEditModal(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>Modify Member Registry Profile</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1.5 }}>
          <TextField label="Full Name" fullWidth value={editName} onChange={(e) => setEditName(e.target.value)} sx={{ mt: 0.5 }} />
          <TextField label="Engineering Role" fullWidth value={editRole} onChange={(e) => setEditRole(e.target.value)} />
          <TextField label="Email Address" type="email" fullWidth value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
          
          <FormControl fullWidth>
            <InputLabel id="edit-status-label">Operational Availability</InputLabel>
            <Select labelId="edit-status-label" value={editStatus} label="Operational Availability" onChange={(e) => setEditStatus(e.target.value as 'Active' | 'Away' | 'On Leave')}>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Away">Away</MenuItem>
              <MenuItem value="On Leave">On Leave</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpenEditModal(false)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained" color="primary">Save Updates</Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}