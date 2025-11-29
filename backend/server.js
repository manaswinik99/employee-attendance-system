const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance_db';

mongoose.connect(MONGO).then(()=>console.log('MongoDB connected')).catch(err=>console.error(err));

// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/dashboard', require('./routes/dashboard'));

app.get('/', (req,res)=> res.send('Employee Attendance API'));

app.listen(PORT, ()=> console.log('Server running on', PORT));
