const userModel = require('../models/userModel');
const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerController = async (req, res) => {
  try {
    const existing = await userModel.findOne({ email: req.body.email });
    if (existing) return res.status(200).send({ success: false, message: 'User already exists' });
    const salt = await bcrypt.genSalt(10);
    req.body.password = await bcrypt.hash(req.body.password, salt);
    const newUser = new userModel(req.body);
    await newUser.save();
    res.status(201).send({ success: true, message: 'Registered successfully!' });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const loginController = async (req, res) => {
  try {
    const user = await userModel.findOne({ email: req.body.email });
    if (!user) return res.status(200).send({ success: false, message: 'User not found' });
    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) return res.status(200).send({ success: false, message: 'Invalid email or password' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
    res.status(200).send({ success: true, message: 'Login successful', token });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const authController = async (req, res) => {
  try {
    const user = await userModel.findById(req.body.userId).select('-password');
    if (!user) return res.status(200).send({ success: false, message: 'User not found' });
    res.status(200).send({ success: true, data: user });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const applyDoctorController = async (req, res) => {
  try {
    const existing = await doctorModel.findOne({ userId: req.body.userId });
    if (existing) return res.status(200).send({ success: false, message: 'Application already submitted' });
    const doctor = new doctorModel({ ...req.body, status: 'pending' });
    await doctor.save();
    const adminUser = await userModel.findOne({ isAdmin: true });
    if (adminUser) {
      adminUser.notification.push({
        type: 'apply-doctor-request',
        message: `${req.body.firstName} ${req.body.lastName} has applied for a doctor account`,
        onClickPath: '/admin/doctors'
      });
      await adminUser.save();
    }
    res.status(200).send({ success: true, message: 'Doctor application submitted successfully' });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const bookAppointmentController = async (req, res) => {
  try {
    req.body.status = 'pending';
    const appointment = new appointmentModel(req.body);
    await appointment.save();
    
    // Safely attempt to dispatch notification to the correct doctor User account
    const mongoose = require('mongoose');
    if (mongoose.Types.ObjectId.isValid(req.body.doctorId)) {
      const doctorDoc = await doctorModel.findById(req.body.doctorId);
      if (doctorDoc) {
        const userDoctor = await userModel.findById(doctorDoc.userId);
        if (userDoctor) {
          userDoctor.notification.push({
            type: 'new-appointment-request',
            message: `A new appointment request from ${req.body.userInfo.name}`,
            onClickPath: '/doctor-dashboard'
          });
          await userDoctor.save();
        }
      }
    }
    
    res.status(200).send({ success: true, message: 'Appointment booked successfully' });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const checkAvailabilityController = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    
    // Check for existing appointments at the same date & time (excluding rejected ones)
    const existing = await appointmentModel.find({
      doctorId,
      date,
      time,
      status: { $ne: 'rejected' }
    });

    if (existing && existing.length > 0) {
      return res.status(200).send({
        success: false,
        message: 'Doctor is not available at this date and time'
      });
    } else {
      return res.status(200).send({
        success: true,
        message: 'Doctor is available at this date and time'
      });
    }
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const getNotificationsController = async (req, res) => {
  try {
    const user = await userModel.findById(req.body.userId);
    const seenNotifications = user.seennotification;
    const notifications = user.notification;
    seenNotifications.push(...notifications);
    user.notification = [];
    user.seennotification = seenNotifications;
    const updatedUser = await user.save();
    res.status(200).send({ success: true, message: 'Notifications marked read', data: updatedUser });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const deleteNotificationsController = async (req, res) => {
  try {
    const user = await userModel.findById(req.body.userId);
    user.seennotification = [];
    const updatedUser = await user.save();
    res.status(200).send({ success: true, message: 'Notifications deleted successfully', data: updatedUser });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const getUserAppointmentsController = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({ userId: req.body.userId });
    res.status(200).send({ success: true, message: 'User appointments', data: appointments });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const getAllApprovedDoctorsController = async (req, res) => {
  try {
    const doctors = await doctorModel.find({ status: 'approved' });
    res.status(200).send({ success: true, message: 'Approved doctors list', data: doctors });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

module.exports = {
  registerController,
  loginController,
  authController,
  applyDoctorController,
  bookAppointmentController,
  checkAvailabilityController,
  getNotificationsController,
  deleteNotificationsController,
  getUserAppointmentsController,
  getAllApprovedDoctorsController
};

