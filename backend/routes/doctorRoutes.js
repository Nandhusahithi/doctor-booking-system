const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const {
  getDoctorInfoController, updateProfileController, getDoctorByIdController,
  getDoctorAppointmentsController, updateAppointmentStatusController
} = require('../controllers/doctorCtrl');

router.post('/getDoctorInfo', authMiddleware, getDoctorInfoController);
router.post('/updateProfile', authMiddleware, updateProfileController);
router.post('/getDoctorById', authMiddleware, getDoctorByIdController);
router.post('/getDoctorAppointments', authMiddleware, getDoctorAppointmentsController);
router.post('/updateAppointmentStatus', authMiddleware, updateAppointmentStatusController);

module.exports = router;
