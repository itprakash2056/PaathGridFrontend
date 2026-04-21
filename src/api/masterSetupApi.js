import api from './axios'

// Gender
export const getGenders = () => api.get('/Gender')
export const createGender = (data) => api.post('/Gender', data)
export const updateGender = (id, data) => api.put(`/Gender/${id}`, data)
export const deleteGender = (id) => api.delete(`/Gender/${id}`)

// BloodGroup
export const getBloodGroups = () => api.get('/BloodGroup')
export const createBloodGroup = (data) => api.post('/BloodGroup', data)
export const updateBloodGroup = (id, data) => api.put(`/BloodGroup/${id}`, data)
export const deleteBloodGroup = (id) => api.delete(`/BloodGroup/${id}`)

// Salution
export const getSalutions = () => api.get('/Salution')
export const createSalution = (data) => api.post('/Salution', data)
export const updateSalution = (id, data) => api.put(`/Salution/${id}`, data)
export const deleteSalution = (id) => api.delete(`/Salution/${id}`)