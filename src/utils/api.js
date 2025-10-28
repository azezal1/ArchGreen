import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000, // 10 seconds
  timeoutErrorMessage: 'Request took too long to complete'
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses and errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle token expiration
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Only redirect if not already on login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }

    // Handle network errors
    if (!error.response) {
      console.error('Network Error:', error.message);
      return Promise.reject({
        response: {
          data: {
            message: 'Unable to connect to server. Please check your internet connection.'
          }
        }
      });
    }

    // Handle timeout
    if (error.code === 'ECONNABORTED') {
      console.error('Request Timeout:', error.message);
      return Promise.reject({
        response: {
          data: {
            message: 'Request timed out. Please try again.'
          }
        }
      });
    }

    // Log all errors in development
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error:', {
        url: originalRequest.url,
        method: originalRequest.method,
        status: error.response?.status,
        data: error.response?.data,
        headers: originalRequest.headers,
        message: error.message
      });
    }

    return Promise.reject(error);
  }
);

// Project API
export const projectApi = {
  getAll: () => api.get('/projects'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
  uploadFile: (projectId, file, category, creditId = null) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);
    if (creditId) {
      formData.append('creditId', creditId);
    }
    return api.post(`/files/${projectId}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  deleteFile: (projectId, fileId) => api.delete(`/files/${projectId}/files/${fileId}`),
  exportToExcel: (id) => api.get(`/projects/${id}/export`, { responseType: 'blob' }),
  updateTimeline: (id, timeline) => api.put(`/projects/${id}/timeline`, timeline),
  updateCosts: (id, costs) => api.put(`/projects/${id}/costs`, costs)
};

// User API
export const userApi = {
  login: (credentials) => api.post('/users/login', credentials),
  register: (userData) => api.post('/users/register', userData),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  updatePreferences: (data) => api.put('/users/preferences', data)
};

// Comment API
export const commentApi = {
  getByCredit: (projectId, creditId) => 
    api.get(`/comments/${projectId}/credits/${creditId}`),
  add: (projectId, creditId, text) => 
    api.post(`/comments/${projectId}/credits/${creditId}`, { text }),
  update: (commentId, text) => 
    api.put(`/comments/${commentId}`, { text }),
  delete: (commentId) => 
    api.delete(`/comments/${commentId}`)
};

// Team API
export const teamApi = {
  getMembers: (projectId) => 
    api.get(`/projects/${projectId}/team`),
  addMember: (projectId, email, role) => 
    api.post(`/projects/${projectId}/team`, { email, role }),
  updateMemberRole: (projectId, userId, role) => 
    api.put(`/projects/${projectId}/team/${userId}`, { role }),
  removeMember: (projectId, userId) => 
    api.delete(`/projects/${projectId}/team/${userId}`)
};

// Recommendation API
export const recommendationApi = {
  getRecommendations: (projectId) => 
    api.post(`/recommendations/${projectId}`),
  acceptRecommendation: (projectId, creditId, category) => 
    api.post(`/recommendations/${projectId}/accept`, { creditId, category }),
  getStats: () => 
    api.get('/recommendations/stats')
};