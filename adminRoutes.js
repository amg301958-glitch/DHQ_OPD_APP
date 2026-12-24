const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Admin Login & Add Doctor
router.post('/login', adminController.loginAdmin);
router.post('/add-doctor', adminController.addDoctor);

// Manage Doctors (Get All, Update Status, Delete)
router.get('/doctors', adminController.getAllDoctors);
router.put('/update-status/:id', adminController.updateDoctorStatus);
router.delete('/delete-doctor/:id', adminController.deleteDoctor);

module.exports = router;
