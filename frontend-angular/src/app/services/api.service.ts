import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API } from './environment';
export interface User { _id?: string; id?: string; name: string; email: string; role: string; }
export interface Product { _id: string; name: string; description: string; category: string; price: number; active: boolean; }
export interface Order { _id: string; customer: User; items: {name: string; quantity: number; price: number}[]; total: number; status: string; createdAt: string; }
export interface Stats { users: number; products: number; orders: number; pending: number; }
@Injectable({providedIn: 'root'})
export class ApiService {
  constructor(private http: HttpClient) {}
  get<T>(path: string) { return this.http.get<T>(API + path); }
  post<T>(path: string, body: unknown) { return this.http.post<T>(API + path, body); }
  put<T>(path: string, body: unknown) { return this.http.put<T>(API + path, body); }
  patch<T>(path: string, body: unknown) { return this.http.patch<T>(API + path, body); }
  delete(path: string) { return this.http.delete(API + path); }
}
export function message(e: any) { return e.error?.message || 'No se pudo completar la operación'; }
