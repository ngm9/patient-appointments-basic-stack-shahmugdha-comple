import axios from 'axios';

// Axios instance pointing at the backend API.
// The React code runs in the browser, which reaches the backend
// on port 5000 exposed by Docker.

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export default api;
