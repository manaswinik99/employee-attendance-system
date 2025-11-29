import React, {useState} from 'react';
import api from '../api';

export default function Login(){
  const [email,setEmail]=useState('employee@example.com');
  const [password,setPassword]=useState('password123');
  const [msg,setMsg]=useState('');
  const doLogin = async ()=>{
    try{
      const res = await api.post('/api/auth/login',{email,password});
      localStorage.setItem('token', res.data.token);
      setMsg('Logged in, token saved. Go to Dashboard.');
    }catch(e){
      setMsg(e.response?.data?.msg || 'Error');
    }
  };
  return <div style={{marginTop:20}}>
    <h3>Login</h3>
    <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" /><br/>
    <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" /><br/>
    <button onClick={doLogin}>Login</button>
    <p>{msg}</p>
    <p>Use seeded users: manager@example.com / employee@example.com (password123)</p>
  </div>
}
