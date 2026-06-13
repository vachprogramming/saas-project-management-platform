'use client';

import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Container, Alert } from '@mui/material';
import { apiRequest } from '@/utils/api';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const data = await apiRequest('/api/auth/register', 'POST', { name, email, password });
      
      // Save token securely in the browser's persistent storage
      localStorage.setItem('token', data.token);
      localStorage.setItem('userEmail', data.email);
      
      setSuccess(true);
      setTimeout(() => {
        router.push('/'); // Automatically redirect to home dashboard after 1.5 seconds
      }, 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed. Please check backend.');
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 12, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: '12px', bgcolor: 'background.paper', border: '1px solid #1f2937', backgroundImage: 'none' }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'center', color: 'primary.main' }}>
            Create Account
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>Success! Redirecting...</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Full Name" variant="outlined" margin="normal" value={name} onChange={(e) => setName(e.target.value)} required />
            <TextField fullWidth label="Email Address" variant="outlined" margin="normal" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <TextField fullWidth label="Password" variant="outlined" margin="normal" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 3, py: 1.5, fontWeight: 600 }}>
              Sign Up
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}