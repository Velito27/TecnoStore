export interface User { id?: string; _id?: string; name: string; email: string; role: string }
export interface Product { _id: string; name: string; description: string; category: string; price: number; active: boolean }
export interface Order { _id: string; items: {name: string; quantity: number; price: number}[]; status: string; total: number; createdAt: string }
export const money = (n: number) => `S/ ${n.toFixed(2)}`;
const base = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api').replace(/\/$/, '');
export async function api<T>(path: string, method = 'GET', data?: unknown, token?: string): Promise<T> {
  const res = await fetch(base + path, { method, headers: {...(data !== undefined ? {'Content-Type':'application/json'} : {}), ...(token ? {Authorization: `Bearer ${token}`} : {})}, ...(data !== undefined ? {body:JSON.stringify(data)} : {}), cache:'no-store' });
  const body = await res.json();
  if (!res.ok) {
    if (res.status === 401 && token && typeof window !== 'undefined') window.dispatchEvent(new Event('tecno-session-expired'));
    throw new Error(body.message || 'No se pudo completar la operación');
  }
  return body as T;
}
