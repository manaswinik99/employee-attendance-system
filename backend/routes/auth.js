const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// POST /api/auth/register
router.post('/register', async (req,res)=>{
  try{
    const {name,email,password,role,employeeId,department} = req.body;
    let user = await User.findOne({email});
    if(user) return res.status(400).json({msg:'User exists'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    user = new User({name,email,password:hash,role,employeeId,department});
    await user.save();
    const payload = {id:user._id, role:user.role};
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secretkey', {expiresIn:'7d'});
    res.json({token});
  }catch(err){
    console.error(err); res.status(500).send('Server error');
  }
});

// POST /api/auth/login
router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({msg:'Invalid credentials'});
    const payload = {id:user._id, role:user.role};
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secretkey', {expiresIn:'7d'});
    res.json({token});
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// GET /api/auth/me
const auth = require('../middleware/auth');
router.get('/me', auth, async (req,res)=>{
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
});

module.exports = router;
