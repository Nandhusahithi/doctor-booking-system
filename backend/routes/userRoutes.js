const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const {
  registerController, loginController, authController,
  applyDoctorController, bookAppointmentController, checkAvailabilityController,
  getNotificationsController, deleteNotificationsController,
  getUserAppointmentsController, getAllApprovedDoctorsController
} = require('../controllers/userCtrl');

router.post('/register', registerController);
router.post('/login', loginController);
router.post('/getUserData', authMiddleware, authController);
router.post('/apply-doctor', authMiddleware, applyDoctorController);
router.post('/book-appointment', authMiddleware, bookAppointmentController);
router.post('/check-booking-availability', authMiddleware, checkAvailabilityController);
router.post('/get-notifications', authMiddleware, getNotificationsController);
router.post('/delete-notifications', authMiddleware, deleteNotificationsController);
router.post('/get-appointments', authMiddleware, getUserAppointmentsController);
router.get('/get-all-approved-doctors', authMiddleware, getAllApprovedDoctorsController);



module.exports = router;
