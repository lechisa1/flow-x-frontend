// src/api/axiosConfig.ts
import axios from 'axios';

const axiosInstance = axios.create({
  // Fallback to localhost:5000 if .env isn't set
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;