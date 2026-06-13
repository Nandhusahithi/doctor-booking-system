const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isDoctor: { type: Boolean, default: false },
  isAdmin: { type: Boolean, default: false },
  notification: { type: Array, default: [] },
  seennotification: { type: Array, default: [] }
}, { timestamps: true });

module.exports = mongoose.model('users', userSchema);
