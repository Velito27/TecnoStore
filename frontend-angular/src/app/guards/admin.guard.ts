import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ApiService, User } from '../services/api.service';
export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService), router = inject(Router), api = inject(ApiService);
  const login = router.createUrlTree(['/login']);
  if (!auth.token) return login;
  return api.get<User>('/auth/me').pipe(map(user => user.role === 'admin' ? true : login), catchError(() => of(login)));
};
