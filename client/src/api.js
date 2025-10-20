// src/api.js
import axios from 'axios';

// Kini nga code automatic nga mogamit sa live server URL kung i-deploy na,
// ug sa localhost kung local development pa.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
});

export default api;