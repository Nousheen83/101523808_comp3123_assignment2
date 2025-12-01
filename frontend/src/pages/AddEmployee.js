import React, {useState} from 'react';
import api from '../api';
import { Container, TextField, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function AddEmployee(){
  const [form,setForm] = useState({name:'',email:'',department:'',position:'',phone:''});
  const [file,setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!form.name) return alert('Name required');
    const fd = new FormData();
    Object.keys(form).forEach(k => fd.append(k, form[k]));
    if (file) fd.append('profileImage', file);
    try {
      await api.post('/employees', fd, { headers: {'Content-Type':'multipart/form-data'} });
      navigate('/employees');
    } catch (err) {
      alert('Add failed: ' + (err.response?.data?.msg || err.message));
    }
  };

  return (
    <Container>
      <h2>Add Employee</h2>
      <TextField fullWidth label="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} sx={{mb:2}}/>
      <TextField fullWidth label="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} sx={{mb:2}}/>
      <TextField fullWidth label="Department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})} sx={{mb:2}}/>
      <TextField fullWidth label="Position" value={form.position} onChange={e=>setForm({...form,position:e.target.value})} sx={{mb:2}}/>
      <TextField fullWidth label="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} sx={{mb:2}}/>
      <input type="file" onChange={e=>setFile(e.target.files[0])} />
      <div style={{marginTop:10}}>
        <Button variant="contained" onClick={handleSubmit}>Save</Button>
      </div>
    </Container>
  );
}
