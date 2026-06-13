const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');

const getDoctorInfoController = async (req, res) => {
  try {
    const doctor = await doctorModel.findOne({ userId: req.body.userId });
    res.status(200).send({ success: true, data: doctor });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const updateProfileController = async (req, res) => {
  try {
    const doctor = await doctorModel.findOneAndUpdate({ userId: req.body.userId }, req.body, { new: true });
    res.status(200).send({ success: true, message: 'Profile updated', data: doctor });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const getDoctorByIdController = async (req, res) => {
  try {
    const doctor = await doctorModel.findById(req.body.doctorId);
    res.status(200).send({ success: true, data: doctor });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const getDoctorAppointmentsController = async (req, res) => {
  try {
    const doctor = await doctorModel.findOne({ userId: req.body.userId });
    if (!doctor) return res.status(200).send({ success: true, data: [] });
    const appointments = await appointmentModel.find({ doctorId: doctor._id.toString() });
    res.status(200).send({ success: true, data: appointments });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const updateAppointmentStatusController = async (req, res) => {
  try {
    const { appointmentId, status } = req.body;
    const appointment = await appointmentModel.findByIdAndUpdate(appointmentId, { status }, { new: true });
    res.status(200).send({ success: true, message: 'Appointment status updated', data: appointment });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

module.exports = {
  getDoctorInfoController,
  updateProfileController,
  getDoctorByIdController,
  getDoctorAppointmentsController,
  updateAppointmentStatusController
};
