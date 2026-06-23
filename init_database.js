// MongoDB initialization script for the healthcare demo
// This script is executed automatically inside the MongoDB container
// at startup via /docker-entrypoint-initdb.d.

// Business context:
// - patients: basic patient demographic info
// - appointments: scheduled appointments referencing patients by _id

// Use the healthcare database
db = db.getSiblingDB('healthcare');

// Clean existing data for a repeatable setup
db.patients.drop();
db.appointments.drop();

// Insert sample patients
const patients = [
  {
    firstName: 'Alice',
    lastName: 'Martin',
    email: 'alice.martin@example.com',
    dateOfBirth: ISODate('1985-03-10T00:00:00Z')
  },
  {
    firstName: 'Bob',
    lastName: 'Singh',
    email: 'bob.singh@example.com',
    dateOfBirth: ISODate('1978-07-22T00:00:00Z')
  },
  {
    firstName: 'Carla',
    lastName: 'Lopez',
    email: 'carla.lopez@example.com',
    dateOfBirth: ISODate('1990-11-05T00:00:00Z')
  },
  {
    firstName: 'David',
    lastName: 'Kim',
    email: 'david.kim@example.com',
    dateOfBirth: ISODate('1982-01-15T00:00:00Z')
  }
];

db.patients.insertMany(patients);

const alice = db.patients.findOne({ email: 'alice.martin@example.com' });
const bob = db.patients.findOne({ email: 'bob.singh@example.com' });
const carla = db.patients.findOne({ email: 'carla.lopez@example.com' });
const david = db.patients.findOne({ email: 'david.kim@example.com' });

// Insert sample appointments referencing patients by _id
const appointments = [
  {
    patientId: alice._id,
    date: ISODate('2025-01-10T09:00:00Z'),
    reason: 'General checkup',
    notes: 'First visit, review medical history.'
  },
  {
    patientId: alice._id,
    date: ISODate('2025-02:15T14:30:00Z'.replace(':', '-')), // keep format simple
    reason: 'Follow-up',
    notes: 'Check lab results and adjust medication.'
  },
  {
    patientId: bob._id,
    date: ISODate('2025-01-12T11:30:00Z'),
    reason: 'Blood pressure check',
    notes: 'Patient reports occasional headaches.'
  },
  {
    patientId: bob._id,
    date: ISODate('2025-03-01T10:00:00Z'),
    reason: 'Diet consultation',
    notes: 'Discuss low-sodium diet options.'
  },
  {
    patientId: carla._id,
    date: ISODate('2025-01-20T16:00:00Z'),
    reason: 'Vaccination',
    notes: 'Seasonal flu shot.'
  },
  {
    patientId: carla._id,
    date: ISODate('2025-04-05T09:15:00Z'),
    reason: 'Annual physical',
    notes: 'Full physical exam and lab work.'
  },
  {
    patientId: david._id,
    date: ISODate('2025-02-02T08:45:00Z'),
    reason: 'Back pain',
    notes: 'Evaluate chronic lower back pain.'
  },
  {
    patientId: david._id,
    date: ISODate('2025-02-16T13:00:00Z'),
    reason: 'Physical therapy follow-up',
    notes: 'Assess progress after therapy.'
  }
];

db.appointments.insertMany(appointments);

// Add a single-field index on patientId, the primary query field for appointments
// This makes lookups like "all appointments for a given patient" efficient.
db.appointments.createIndex({ patientId: 1 });
