const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

// Get all appointments for a specific patient
router.get('/patients/:id/appointments', controller.getAppointmentsForPatient);

// Create a new appointment for a specific patient
router.post('/patients/:id/appointments', controller.createAppointmentForPatient);

// Update an existing appointment by ID
router.patch('/appointments/:id', controller.updateAppointment);

module.exports = router;
