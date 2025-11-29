import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import History from './pages/History';

function App(){
  return (
    <BrowserRouter>
      <div style={{padding:20,fontFamily:'Arial'}}>
        <h2>Employee Attendance System (Starter)</h2>
        <nav><Link to='/login'>Login</Link> | <Link to='/dashboard'>Dashboard</Link> | <Link to='/history'>History</Link></nav>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/history" element={<History/>} />
          <Route path="*" element={<Login/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
export default App;
