const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

async function request(path: string, options: RequestInit = {}, requireAuth = true) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  const token = localStorage.getItem('loop_token');
  if (requireAuth && token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

export async function loginUser(email: string, password: string) {
  const data = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }, false);
  localStorage.setItem('loop_token', data.token);
  return data;
}

export async function registerUser(name: string, email: string, password: string) {
  const data = await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  }, false);
  localStorage.setItem('loop_token', data.token);
  return data;
}

export async function getCurrentUser() {
  return request('/api/auth/me');
}

export async function updateProfile(payload: Record<string, string>) {
  return request('/api/profile', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function getDashboardData() {
  return request('/api/dashboard');
}

export async function getFeedbackData() {
  return request('/api/feedback');
}

export async function addFeedback(payload: Record<string, unknown>) {
  return request('/api/feedback', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateFeedbackStatus(id: number) {
  return request(`/api/feedback/${id}`, {
    method: 'PATCH',
  });
}

export async function getInsights() {
  return request('/api/ai/insights');
}
