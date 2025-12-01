import React from 'react';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, cursor:'pointer' }} onClick={()=>navigate('/')}>
          Comp3123 App
        </Typography>
        {!token && <>
          <Button color="inherit" onClick={()=>navigate('/login')}>Login</Button>
          <Button color="inherit" onClick={()=>navigate('/signup')}>Signup</Button>
        </>}
        {token && <Button color="inherit" onClick={logout}>Logout</Button>}
      </Toolbar>
    </AppBar>
  );
}
