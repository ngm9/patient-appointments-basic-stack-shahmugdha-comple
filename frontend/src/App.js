import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AppointmentsPage from './components/ComponentName';

function App() {
  return (
    <Router>
      <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
        <h1>Patient Appointments Demo</h1>
        <nav style={{ marginBottom: '1rem' }}>
          <Link to="/">Appointments</Link>
        </nav>
        <Routes>
          <Route path="/" element={<AppointmentsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
