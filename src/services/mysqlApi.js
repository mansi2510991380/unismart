import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const mysqlClient = axios.create({
  baseURL: API_BASE,
  timeout: 3500,
});

export function setAuthToken(token) {
  if (token) {
    mysqlClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete mysqlClient.defaults.headers.common.Authorization;
  }
}

export async function loginWithMySQL(email, password) {
  const { data } = await mysqlClient.post('/auth/login', { email, password });
  return data;
}

export async function registerWithMySQL(payload) {
  const { data } = await mysqlClient.post('/auth/register', payload);
  return data;
}

export async function updateProfileWithMySQL(updates) {
  const { data } = await mysqlClient.put('/auth/profile', updates);
  return data;
}
