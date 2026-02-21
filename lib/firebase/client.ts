const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';

async function request(method: string, endpoint: string, body?: unknown, token?: string | null): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload?.message || `Request failed: ${response.status}`);
  }
  return payload;
}

export function apiGet(endpoint: string, token?: string | null) {
  return request('GET', endpoint, undefined, token);
}

export function apiPost(endpoint: string, body: unknown, token?: string | null) {
  return request('POST', endpoint, body, token);
}
