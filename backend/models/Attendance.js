const mongoose = require('mongoose');
const AttendanceSchema = new mongoose.Schema({
  userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required:true},
  date: {type: String, required:true}, // YYYY-MM-DD
  checkInTime: {type: Date},
  checkOutTime: {type: Date},
  status: {type: String, enum: ['present','absent','late','half-day'], default: 'present'},
  totalHours: {type: Number, default: 0},
  createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('Attendance', AttendanceSchema);
