const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { getAllUsersController, getAllDoctorsController, changeAccountStatusController } = require('../controllers/adminCtrl');

router.post('/getAllUsers', authMiddleware, getAllUsersController);
router.post('/getAllDoctors', authMiddleware, getAllDoctorsController);
router.post('/changeAccountStatus', authMiddleware, changeAccountStatusController);

module.exports = router;
