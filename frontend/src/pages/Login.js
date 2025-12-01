import React, {useState} from 'react';
import api from '../api';
import { TextField, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [form,setForm] = useState({email:'',password:''});
  const navigate = useNavigate();
  const handle = async () => {
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/employees');
    } catch (err) {
      alert(err.response?.data?.msg || 'Login failed');
    }
  };
  return (
    <Container maxWidth="sm" sx={{mt:4}}>
      <h2>Login</h2>
      <TextField fullWidth label="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} sx={{mb:2}}/>
      <TextField fullWidth type="password" label="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} sx={{mb:2}}/>
      <Button variant="contained" onClick={handle}>Login</Button>
    </Container>
  );
}
