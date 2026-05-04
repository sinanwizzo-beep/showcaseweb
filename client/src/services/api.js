import axios from 'axios';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';
const API_BASE_URL = `${SERVER_URL}/api`;

export { SERVER_URL };

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor for handling tokens (if needed later)
api.interceptors.request.use(config => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const productAPI = {
    getAll: () => api.get('/products'),
    getById: (id) => api.get(`/products/${id}`),
    add: (formData) => api.post('/products/add', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    update: (id, formData) => api.put(`/products/update/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    delete: (id) => api.delete(`/products/delete/${id}`)
};

export const adminAPI = {
    login: (credentials) => api.post('/admin/login', credentials)
};

export const settingsAPI = {
    get: () => api.get('/settings'),
    update: (formData) => api.put('/settings/update', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
};

export default api;
