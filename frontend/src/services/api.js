const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `API error ${response.status}`);
  }
  return response.json();
}

export const api = {
  chat: (message, language = 'English') =>
    request('/rights/chat', { method: 'POST', body: JSON.stringify({ message, language }) }),
  matchSchemes: (profile) =>
    request('/schemes/match', { method: 'POST', body: JSON.stringify(profile) }),
  analyzeDocuments: (required_documents, available_documents, scheme_name) =>
    request('/documents/analyze', {
      method: 'POST',
      body: JSON.stringify({ required_documents, available_documents, scheme_name })
    }),
  legalAid: (district = '') =>
    request(`/legal-aid/nearby${district ? `?district=${encodeURIComponent(district)}` : ''}`)
};
