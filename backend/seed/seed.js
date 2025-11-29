/*
Simple seed script to create one manager and one employee.
Run: node seed/seed.js
*/
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const dotenv = require('dotenv');
dotenv.config();
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/attendance_db';
mongoose.connect(MONGO).then(async ()=>{
  console.log('connected');
  await User.deleteMany({});
  const salt = await bcrypt.genSalt(10);
  const pwd = await bcrypt.hash('password123', salt);
  const manager = new User({name:'Manager One', email:'manager@example.com', password:pwd, role:'manager', employeeId:'MGR001', department:'Admin'});
  const emp = new User({name:'Employee One', email:'employee@example.com', password:pwd, role:'employee', employeeId:'EMP001', department:'Engineering'});
  await manager.save();
  await emp.save();
  console.log('seeded users');
  process.exit(0);
}).catch(err=>console.error(err));
