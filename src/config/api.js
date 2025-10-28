const API_BASE_URL = 'http://localhost:5001/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/users/login`,
    REGISTER: `${API_BASE_URL}/users/register`,
    PROFILE: `${API_BASE_URL}/users/profile`,
  },
  PROJECTS: {
    LIST: `${API_BASE_URL}/projects`,
    DETAILS: (id) => `${API_BASE_URL}/projects/${id}`,
    CREATE: `${API_BASE_URL}/projects`,
    UPDATE: (id) => `${API_BASE_URL}/projects/${id}`,
    DELETE: (id) => `${API_BASE_URL}/projects/${id}`,
    EXPORT: (id) => `${API_BASE_URL}/projects/${id}/export`,
    TEAM: {
      ADD: (id) => `${API_BASE_URL}/projects/${id}/team`,
      UPDATE: (id, userId) => `${API_BASE_URL}/projects/${id}/team/${userId}`,
      REMOVE: (id, userId) => `${API_BASE_URL}/projects/${id}/team/${userId}`,
    },
  },
  FILES: {
    UPLOAD: `${API_BASE_URL}/files/upload`,
    LIST: (projectId) => `${API_BASE_URL}/files/${projectId}`,
    DELETE: (fileId) => `${API_BASE_URL}/files/${fileId}`,
  },
  COMMENTS: {
    LIST: (projectId) => `${API_BASE_URL}/comments/${projectId}`,
    ADD: `${API_BASE_URL}/comments`,
    UPDATE: (id) => `${API_BASE_URL}/comments/${id}`,
    DELETE: (id) => `${API_BASE_URL}/comments/${id}`,
  },
};