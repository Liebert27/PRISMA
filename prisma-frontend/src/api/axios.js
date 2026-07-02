import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', 
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor Request: Menyisipkan token ke setiap permintaan
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor Response: Menangani kondisi Unauthenticated (401) otomatis
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Jika backend Laravel mengembalikan status 401 (Token Expired / Invalid)
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      
      // Paksa halaman berpindah ke login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;