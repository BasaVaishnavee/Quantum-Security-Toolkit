import axios from 'axios';

// Create an Axios instance pointing to the actual Flask backend
const api = axios.create({
  baseURL: 'http://127.0.0.1:5000',
  timeout: 30000, // extend timeout to allow for quantum simulation latency
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request logger interceptor for terminal debugging
api.interceptors.request.use(
  (config) => {
    console.log(`[Mock API Request] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
