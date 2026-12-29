import API from './api';

export const getTemples = (params = {}) => API.get('/temples', { params }).then(r => r.data);
export const getTempleById = (id) => API.get(`/temples/${id}`).then(r => r.data);
export const createTemple = (data) => API.post('/temples', data).then(r => r.data);
export const updateTemple = (id, data) => API.put(`/temples/${id}`, data).then(r => r.data);
export const deleteTemple = (id) => API.delete(`/temples/${id}`).then(r => r.data);
export const getSlots = (params = {}) => API.get('/slots', { params }).then(r => r.data);
