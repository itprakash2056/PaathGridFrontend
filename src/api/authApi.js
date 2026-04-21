import api from './axios'

export const login = (data) => 
  api.post('/Auth/login', data)

export const changePassword = (data) => 
  api.post('/Auth/change-password', data)

export const forgotPassword = (data) => 
  api.post('/Auth/forgot-password', data)

export const resetPassword = (data) => 
  api.post('/Auth/reset-password', data)

export const getMe = () => 
  api.get('/Auth/me')