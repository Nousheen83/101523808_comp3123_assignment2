import React, {useEffect, useState} from 'react';
import api from '../api';
import { Container, Button, Table, TableBody, TableCell, TableHead, TableRow, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Employees(){
  const [emps, setEmps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q,setQ] = useState({department:'',position:''});
  const navigate = useNavigate();

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await api.get('/employees');
      setEmps(res.data);
    } catch (err) {
      alert('Error loading employees');
    } finally { setLoading(false); }
  };

  useEffect(()=> { fetchAll(); }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const params = {};
      if (q.department) params.department = q.department;
      if (q.position) params.position = q.position;
      const res = await api.get('/employees/search', { params });
      setEmps(res.data);
    } catch (err) { alert('Search failed'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return;
    try {
      await api.delete(`/employees/${id}`);
      fetchAll();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <Container>
      <h2>Employees</h2>
      <Button variant="contained" onClick={()=>navigate('/employees/add')}>Add Employee</Button>
      <div style={{marginTop:12, marginBottom:12}}>
        <TextField label="Department" value={q.department} onChange={e=>setQ({...q,department:e.target.value})} sx={{mr:2}}/>
        <TextField label="Position" value={q.position} onChange={e=>setQ({...q,position:e.target.value})} sx={{mr:2}}/>
        <Button onClick={handleSearch}>Search</Button>
        <Button onClick={fetchAll} sx={{ml:2}}>Reset</Button>
      </div>
      {loading ? <p>Loading...</p> : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Position</TableCell>
              <TableCell>Profile</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {emps.map(e=>(
              <TableRow key={e._id}>
                <TableCell>{e.name}</TableCell>
                <TableCell>{e.department}</TableCell>
                <TableCell>{e.position}</TableCell>
                <TableCell>{e.profileImage ? <img src={e.profileImage} width="60" alt="p"/> : '—'}</TableCell>
                <TableCell>
                  <Button onClick={()=>navigate(`/employees/${e._id}`)}>View</Button>
                  <Button onClick={()=>navigate(`/employees/${e._id}/edit`)}>Edit</Button>
                  <Button color="error" onClick={()=>handleDelete(e._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Container>
  );
}
