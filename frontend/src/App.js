import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Employees from './pages/Employees';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import EmployeeView from './pages/EmployeeView';
import NavBar from './components/NavBar';

function PrivateRoute({children}) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <NavBar/>
      <Routes>
        <Route path="/signup" element={<Signup/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/employees" element={<PrivateRoute><Employees/></PrivateRoute>} />
        <Route path="/employees/add" element={<PrivateRoute><AddEmployee/></PrivateRoute>} />
        <Route path="/employees/:id" element={<PrivateRoute><EmployeeView/></PrivateRoute>} />
        <Route path="/employees/:id/edit" element={<PrivateRoute><EditEmployee/></PrivateRoute>} />
        <Route path="/" element={<Navigate to="/employees" />} />
        <Route path="/employees/view/:id" element={<EmployeeView />} />
        <Route path="/employees/edit/:id" element={<EditEmployee />} />

      </Routes>
    </Router>
  );
}

export default App;
