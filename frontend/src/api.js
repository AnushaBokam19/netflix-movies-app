const API_BASE = import.meta.env.DEV ? '/api' : 'http://localhost:5000';

export async function signup({ username, email, phone_no, password }) {
  const res = await fetch(`${API_BASE}/registration/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, phone_no, password }),
    credentials: 'include',
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export async function login({ username, email, password }) {
  const res = await fetch(`${API_BASE}/registration/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
    credentials: 'include',
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}
