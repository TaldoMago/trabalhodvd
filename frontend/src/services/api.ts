const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
 const response = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
 if (response.status === 204) return undefined as T;
 const data = await response.json().catch(() => ({}));
 if (!response.ok) { const message = Array.isArray(data.message) ? data.message.join(', ') : data.message || data.error || 'Não foi possível concluir a operação'; throw new Error(message); }
 return data as T;
}
