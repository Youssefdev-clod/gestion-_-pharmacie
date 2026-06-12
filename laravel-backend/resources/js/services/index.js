import api from './api';

export const authService = {
    login: (email, password) => 
        api.post('/auth/login', { email, password }),
    
    logout: () => 
        api.post('/auth/logout'),
    
    getMe: () => 
        api.get('/user'),
    
    refreshToken: () => 
        api.post('/auth/refresh'),
};

export const medicamentService = {
    getAll: (params = {}) => 
        api.get('/medicaments', { params }),
    
    getById: (id) => 
        api.get(`/medicaments/${id}`),
    
    create: (data) => 
        api.post('/medicaments', data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        }),
    
    update: (id, data) => 
        api.put(`/medicaments/${id}`, data, {
            headers: { 'Content-Type': 'multipart/form-data' }
        }),
    
    delete: (id) => 
        api.delete(`/medicaments/${id}`),
    
    search: (term, limit = 10) => 
        api.get('/medicaments/search/query', { params: { q: term, limit } }),
    
    getLowStock: () => 
        api.get('/medicaments/low-stock'),
    
    getExpired: () => 
        api.get('/medicaments/expired'),
    
    getStatistics: () => 
        api.get('/medicaments/statistics'),
    
    updateStock: (id, data) => 
        api.post(`/medicaments/${id}/update-stock`, data),
};

export const categorieService = {
    getAll: () => 
        api.get('/categories'),
    
    getById: (id) => 
        api.get(`/categories/${id}`),
    
    create: (data) => 
        api.post('/categories', data),
    
    update: (id, data) => 
        api.put(`/categories/${id}`, data),
    
    delete: (id) => 
        api.delete(`/categories/${id}`),
};

export const fournisseurService = {
    getAll: () => 
        api.get('/fournisseurs'),
    
    getById: (id) => 
        api.get(`/fournisseurs/${id}`),
    
    create: (data) => 
        api.post('/fournisseurs', data),
    
    update: (id, data) => 
        api.put(`/fournisseurs/${id}`, data),
    
    delete: (id) => 
        api.delete(`/fournisseurs/${id}`),
};
