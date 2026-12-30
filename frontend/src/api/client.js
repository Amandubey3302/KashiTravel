import axios from 'axios';

// Use the current origin by default. Vite proxies /api to the local backend in
// development, while production serves the API from the same domain.
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach kashi_admin_token if present in localStorage
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('kashi_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle 401 Unauthorized by clearing token & redirecting to admin login
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear expired / invalid token
      localStorage.removeItem('kashi_admin_token');
      localStorage.removeItem('kashi_admin_user');

      // Only redirect if current route is under /admin and not already on /admin/login
      if (
        window.location.pathname.startsWith('/admin') &&
        window.location.pathname !== '/admin/login'
      ) {
        window.location.href = '/admin/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default client;

