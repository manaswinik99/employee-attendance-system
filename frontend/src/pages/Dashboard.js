import React, {useEffect, useState} from 'react';
import api from '../api';

function authHeader(){
  const t = localStorage.getItem('token');
  return { headers: { Authorization: 'Bearer ' + t } };
}

export default function Dashboard(){
  const [today, setToday] = useState(null);
  const [msg, setMsg] = useState('');
  useEffect(()=>{ fetchToday(); },[]);
  async function fetchToday(){
    try{
      const res = await api.get('/api/attendance/today', authHeader());
      setToday(res.data);
    }catch(e){
      setMsg('Please login first and set token.');
    }
  }
  async function checkIn(){
    try{
      await api.post('/api/attendance/checkin', {}, authHeader());
      fetchToday();
    }catch(e){ setMsg(e.response?.data?.msg || 'Error'); }
  }
  async function checkOut(){
    try{
      await api.post('/api/attendance/checkout', {}, authHeader());
      fetchToday();
    }catch(e){ setMsg(e.response?.data?.msg || 'Error'); }
  }
  return <div style={{marginTop:20}}>
    <h3>Dashboard</h3>
    <div>Today's record: {today ? JSON.stringify(today) : 'Not found'}</div>
    <div style={{marginTop:10}}>
      <button onClick={checkIn}>Check In</button>
      <button onClick={checkOut} style={{marginLeft:10}}>Check Out</button>
    </div>
    <p style={{color:'red'}}>{msg}</p>
  </div>
}
