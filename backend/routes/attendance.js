const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');

// POST /api/attendance/checkin
router.post('/checkin', auth, async (req,res)=>{
  try{
    const userId = req.user.id;
    const today = new Date().toISOString().slice(0,10);
    let rec = await Attendance.findOne({userId, date: today});
    if(rec) return res.status(400).json({msg:'Already checked in'});
    rec = new Attendance({userId, date: today, checkInTime: new Date()});
    await rec.save();
    res.json(rec);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// POST /api/attendance/checkout
router.post('/checkout', auth, async (req,res)=>{
  try{
    const userId = req.user.id;
    const today = new Date().toISOString().slice(0,10);
    let rec = await Attendance.findOne({userId, date: today});
    if(!rec) return res.status(400).json({msg:'No check-in found'});
    if(rec.checkOutTime) return res.status(400).json({msg:'Already checked out'});
    rec.checkOutTime = new Date();
    // compute total hours in decimal
    rec.totalHours = (rec.checkOutTime - rec.checkInTime)/1000/3600;
    await rec.save();
    res.json(rec);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// GET my history
router.get('/my-history', auth, async (req,res)=>{
  const userId = req.user.id;
  const items = await Attendance.find({userId}).sort({date:-1}).limit(200);
  res.json(items);
});

// GET today
router.get('/today', auth, async (req,res)=>{
  const userId = req.user.id;
  const today = new Date().toISOString().slice(0,10);
  const rec = await Attendance.findOne({userId, date: today});
  res.json(rec || {status:'absent'});
});

// Manager: all
router.get('/all', auth, async (req,res)=>{
  // Basic role check - in production, verify manager role properly
  if(req.user.role !== 'manager') return res.status(403).json({msg:'Forbidden'});
  const items = await Attendance.find().sort({date:-1}).limit(500).populate('userId','name email employeeId department');
  res.json(items);
});

module.exports = router;
