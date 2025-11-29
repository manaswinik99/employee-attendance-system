const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

router.get('/employee', auth, async (req,res)=>{
  // For employee: summary for this month
  const userId = req.user.id;
  const month = new Date().toISOString().slice(0,7); // YYYY-MM
  const items = await Attendance.find({userId, date: { $regex: `^${month}` }});
  res.json({count: items.length, items});
});

router.get('/manager', auth, async (req,res)=>{
  if(req.user.role !== 'manager') return res.status(403).json({msg:'Forbidden'});
  const totalEmployees = await User.countDocuments();
  const today = new Date().toISOString().slice(0,10);
  const presentToday = await Attendance.countDocuments({date:today});
  res.json({totalEmployees, presentToday});
});

module.exports = router;
