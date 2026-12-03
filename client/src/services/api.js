import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  withCredentials: true,
});

export async function fetchProjects() {
  const { data } = await api.get('/projects');
  return data.data;
}

export async function fetchProfile() {
  const { data } = await api.get('/profile');
  return data.data;
}

export async function submitEnquiry(payload) {
  const { data } = await api.post('/enquiries', payload);
  return data;
}

export async function sendViaFormSubmit(recipientEmail, payload) {
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      company: payload.company || 'Not provided',
      service: payload.service || 'Not specified',
      message: payload.message,
      _subject: `New RK Designs project enquiry — ${payload.name}`,
      _replyto: payload.email,
      _template: 'table',
    }),
  });
  const result = await response.json().catch(() => ({}));
  const ok = response.ok && result.success !== false && result.success !== 'false';
  return { ok, result };
}

export async function getOwnerSession() {
  const { data } = await api.get('/owner/session');
  return data.data;
}

export async function loginOwner(password) {
  const { data } = await api.post('/owner/login', { password });
  return data;
}

export async function logoutOwner() {
  const { data } = await api.post('/owner/logout');
  return data;
}

export async function uploadOwnerImage(file) {
  const formData = new FormData();
  formData.append('image', file);
  const { data } = await api.post('/owner/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
}

export async function updateOwnerProfile(payload) {
  const { data } = await api.put('/owner/profile', payload);
  return data;
}

export async function fetchOwnerProjects() {
  const { data } = await api.get('/owner/projects');
  return data.data;
}

export async function createOwnerProject(payload) {
  const { data } = await api.post('/owner/projects', payload);
  return data;
}

export async function updateOwnerProject(id, payload) {
  const { data } = await api.put(`/owner/projects/${id}`, payload);
  return data;
}

export async function deleteOwnerProject(id) {
  const { data } = await api.delete(`/owner/projects/${id}`);
  return data;
}

export async function fetchOwnerEnquiries() {
  const { data } = await api.get('/owner/enquiries');
  return data.data;
}

export async function updateEnquiryStatus(id, status) {
  const { data } = await api.patch(`/owner/enquiries/${id}`, { status });
  return data.data;
}

export async function deleteOwnerEnquiry(id) {
  const { data } = await api.delete(`/owner/enquiries/${id}`);
  return data;
}

export default api;
