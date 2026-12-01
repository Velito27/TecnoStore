import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';
import { API } from './environment';
export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token;
  if (!token || req.headers.has('Authorization') || req.url === API + '/auth/login' || !req.url.startsWith(API + '/')) return next(req);
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })).pipe(catchError(err => {
    if (err.status === 401) auth.clear();
    return throwError(() => err);
  }));
};
