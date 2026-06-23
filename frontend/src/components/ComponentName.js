import React, { useState } from 'react';

// This component currently uses hardcoded mock data and console.log statements.
// Your task is to replace these with real API calls using axios/fetch
// and to manage loading and error states.

const initialMockAppointments = [
  {
    _id: 'mock-1',
    patientName: 'Alice Martin',
    date: '2025-01-10T09:00:00.000Z',
    reason: 'General checkup'
  },
  {
    _id: 'mock-2',
    patientName: 'Bob Singh',
    date: '2025-01-12T11:30:00.000Z',
    reason: 'Follow-up visit'
  }
];

function AppointmentsPage() {
  const [patientId, setPatientId] = useState('');
  const [appointments, setAppointments] = useState(initialMockAppointments);
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLoadAppointments = (event) => {
    event.preventDefault();
    setError('');
    console.log('Would load appointments from API for patientId:', patientId);
    // TODO: Use the API service to fetch appointments from the backend
    // and update the appointments state, as well as loading/error states.
  };

  const handleCreateAppointment = (event) => {
    event.preventDefault();
    setError('');
    console.log('Would create appointment via API with', {
      patientId,
      date,
      reason,
      notes
    });
    // TODO: Use the API service to POST a new appointment
    // and update the appointments list when the request succeeds.
  };

  return (
    <div>
      <h2>Appointments</h2>

      <form onSubmit={handleLoadAppointments} style={{ marginBottom: '1rem' }}>
        <label>
          Patient ID:{' '}
          <input
            type="text"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            placeholder="Paste a patient _id from MongoDB"
            style={{ width: '320px' }}
          />
        </label>
        <button type="submit" style={{ marginLeft: '0.5rem' }}>
          Load Appointments
        </button>
      </form>

      {isLoading && <p>Loading appointments...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul>
        {appointments.map((appt) => (
          <li key={appt._id}>
            <strong>{appt.patientName || appt.patientId}</strong> –{' '}
            {new Date(appt.date).toLocaleString()} – {appt.reason}
          </li>
        ))}
      </ul>

      <h3 style={{ marginTop: '1.5rem' }}>Create Appointment (currently mock)</h3>
      <form onSubmit={handleCreateAppointment}>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>
            Date/time (ISO):{' '}
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="2025-01-20T09:00:00.000Z"
              style={{ width: '280px' }}
            />
          </label>
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>
            Reason:{' '}
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Consultation"
              style={{ width: '280px' }}
            />
          </label>
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>
            Notes:{' '}
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes for the visit"
              style={{ width: '280px' }}
            />
          </label>
        </div>
        <button type="submit">Create Appointment</button>
      </form>
    </div>
  );
}

export default AppointmentsPage;
