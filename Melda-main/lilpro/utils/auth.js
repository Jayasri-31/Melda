import axios from 'axios';

export const BASE_URL = "https://aleisha-undemonstrational-maryalice.ngrok-free.dev/melda";
// OR ngrok URL

export const register = (data) =>
  axios.post(`${BASE_URL}/register`, data);

export const login = (data) =>
  axios.post(`${BASE_URL}/login`, data);

export const forgotPassword = (data) =>
  axios.post(`${BASE_URL}/forgot-password`, data);

export const resetPassword = (data) =>
  axios.post(`${BASE_URL}/reset-password`, data);