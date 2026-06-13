const userModel = require('../models/userModel');
const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');

const getAllUsersController = async (req, res) => {
  try {
    const users = await userModel.find({}).select('-password');
    res.status(200).send({ success: true, data: users });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const getAllDoctorsController = async (req, res) => {
  try {
    const doctors = await doctorModel.find({});
    res.status(200).send({ success: true, data: doctors });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

const changeAccountStatusController = async (req, res) => {
  try {
    const { doctorId, status } = req.body;
    const doctor = await doctorModel.findByIdAndUpdate(doctorId, { status }, { new: true });
    const user = await userModel.findById(doctor.userId);
    user.isDoctor = status === 'approved';
    user.notification.push({
      type: 'doctor-account-request-updated',
      message: `Your doctor account has been ${status}`,
      onClickPath: '/notification'
    });
    await user.save();
    res.status(200).send({ success: true, message: `Doctor ${status}`, data: doctor });
  } catch (err) {
    res.status(500).send({ success: false, message: err.message });
  }
};

module.exports = { getAllUsersController, getAllDoctorsController, changeAccountStatusController };
