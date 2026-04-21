import api from './axios'

export const getSchools = (page = 1, pageSize = 10, search = '') =>
  api.get(`/Schools?page=${page}&pageSize=${pageSize}&search=${search}`)

export const getSchoolById = (id) => 
  api.get(`/Schools/${id}`)

export const createSchool = (data) => 
  api.post('/Schools', data)

export const updateSchool = (id, data) => 
  api.put(`/Schools/${id}`, data)

export const toggleSchoolActive = (id) => 
  api.patch(`/Schools/${id}/toggle-active`)