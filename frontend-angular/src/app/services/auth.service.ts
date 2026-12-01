import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { switchMap, of, catchError } from 'rxjs';
import { API } from './environment';
import { User } from './api.service';
@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient, private router: Router) {}
  get token() { return sessionStorage.getItem('tecno-admin-token'); }
  login(email: string, password: string) {
    return this.http.post<{token: string; user: User}>(API + '/auth/login', {email, password}).pipe(switchMap(data => {
      if (data.user.role === 'admin') { sessionStorage.setItem('tecno-admin-token', data.token); return of(data); }
      return this.http.post(API + '/auth/logout', {}, {headers: {Authorization: 'Bearer ' + data.token}}).pipe(switchMap(() => of(data)), catchError(() => of(data)));
    }));
  }
  clear() { sessionStorage.removeItem('tecno-admin-token'); this.router.navigate(['/login']); }
  logout() { this.http.post(API + '/auth/logout', {}).subscribe({ next: () => this.clear(), error: () => this.clear() }); }
}
