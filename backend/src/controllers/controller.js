const { Appointment } = require('../models/ModelName');
const mongoose = require('mongoose');

// NOTE: All of these controllers currently return mock data.
// Your task is to replace the mock data with real Mongoose queries
// using find(), save(), and findByIdAndUpdate(), including basic
// validation and error handling.

// GET /api/patients/:id/appointments
exports.getAppointmentsForPatient = async (req, res) => {
  // TODO: Replace mock data with a real Mongoose query
  const patientId = req.params.id;

  // Basic example of the shape of data the frontend expects
  const mockAppointments = [
    {
      _id: 'mock-appointment-1',
      patientId,
      date: '2025-01-10T09:00:00.000Z',
      reason: 'Mock checkup',
      notes: 'This is mock data returned from the controller.'
    }
  ];

  res.status(200).json(mockAppointments);
};

// POST /api/patients/:id/appointments
exports.createAppointmentForPatient = async (req, res) => {
  // TODO: Replace mock data with creating and saving a new Appointment document
  const patientId = req.params.id;
  const { date, reason, notes } = req.body || {};

  const mockCreatedAppointment = {
    _id: 'mock-created-appointment',
    patientId,
    date: date || '2025-02-01T09:00:00.000Z',
    reason: reason || 'New mock appointment',
    notes: notes || 'This would be stored in MongoDB.'
  };

  res.status(201).json(mockCreatedAppointment);
};

// PATCH /api/appointments/:id
exports.updateAppointment = async (req, res) => {
  // TODO: Replace mock data with findByIdAndUpdate on the Appointment model
  const appointmentId = req.params.id;
  const { date, reason, notes } = req.body || {};

  const mockUpdatedAppointment = {
    _id: appointmentId,
    date: date || '2025-03-01T09:00:00.000Z',
    reason: reason || 'Updated mock appointment',
    notes: notes || 'This would be updated in MongoDB.'
  };

  res.status(200).json(mockUpdatedAppointment);
};
