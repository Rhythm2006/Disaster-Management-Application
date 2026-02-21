const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(method, endpoint, body) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload?.message || `Request failed: ${response.status}`);
  }

  return payload;
}

export function apiGet(endpoint) {
  return request('GET', endpoint);
}

export function apiPost(endpoint, body) {
  return request('POST', endpoint, body);
}
