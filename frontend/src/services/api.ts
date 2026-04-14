import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { getToken } from './firebase';

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token on every request
api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = await getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const authApi = {
  getMe: () => api.get('/api/auth/me'),
  updateProfile: (data: any) => api.put('/api/auth/profile', data),
  getLeaderboard: () => api.get('/api/auth/leaderboard'),
};

// Complaints
export const complaintApi = {
  create: (formData: FormData) =>
    api.post('/api/complaints', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getAll: (params?: Record<string, any>) => api.get('/api/complaints', { params }),
  getById: (id: string) => api.get(`/api/complaints/${id}`),
  getMy: () => api.get('/api/complaints/my'),
  vote: (id: string) => api.post(`/api/complaints/${id}/vote`),
  updateStatus: (id: string, data: { status: string; message: string }) =>
    api.patch(`/api/complaints/${id}/status`, data),
  getStats: (params?: Record<string, any>) => api.get('/api/complaints/stats', { params }),
};

// Schemes
export const schemeApi = {
  getAll: (params?: Record<string, any>) => api.get('/api/schemes', { params }),
  getById: (id: string) => api.get(`/api/schemes/${id}`),
  matchForUser: () => api.get('/api/schemes/match'),
  seed: () => api.get('/api/schemes/seed'),
};

// MLA
export const mlaApi = {
  getAll: (params?: Record<string, any>) => api.get('/api/mla', { params }),
  getById: (id: string) => api.get(`/api/mla/${id}`),
  seed: () => api.get('/api/mla/seed'),
};

// RTI
export const rtiApi = {
  generate: (data: { subject: string; department: string; state: string; details: string }) =>
    api.post('/api/rti', data),
  getMy: () => api.get('/api/rti/my'),
  downloadPdf: (id: string) =>
    api.get(`/api/rti/${id}/pdf`, { responseType: 'blob' }),
  updateStatus: (id: string, status: string) =>
    api.patch(`/api/rti/${id}/status`, { status }),
};

// User
export const userApi = {
  getStats: () => api.get('/api/user/stats'),
};

export default api;
