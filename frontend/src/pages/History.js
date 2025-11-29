import React, {useEffect, useState} from 'react';
import api from '../api';
function authHeader(){ const t = localStorage.getItem('token'); return { headers: { Authorization: 'Bearer ' + t } }; }
export default function History(){
  const [items, setItems] = useState([]);
  useEffect(()=>{ fetch(); },[]);
  async function fetch(){
    try{
      const res = await api.get('/api/attendance/my-history', authHeader());
      setItems(res.data);
    }catch(e){}
  }
  return <div style={{marginTop:20}}>
    <h3>My Attendance History</h3>
    <table border="1" cellPadding="6"><thead><tr><th>Date</th><th>Check In</th><th>Check Out</th><th>Total Hours</th></tr></thead>
      <tbody>
        {items.map(it=>(
          <tr key={it._id}><td>{it.date}</td><td>{it.checkInTime ? new Date(it.checkInTime).toLocaleTimeString() : ''}</td><td>{it.checkOutTime ? new Date(it.checkOutTime).toLocaleTimeString() : ''}</td><td>{(it.totalHours||0).toFixed(2)}</td></tr>
        ))}
      </tbody>
    </table>
  </div>
}
