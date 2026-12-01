import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { message } from '../services/api.service';
@Component({ standalone: true, imports: [CommonModule, ReactiveFormsModule], template: `
  <section class="login panel"><h1>Acceso administrativo</h1><p>Ingresa con tu cuenta de administrador.</p>
  <form [formGroup]="form" (ngSubmit)="submit()"><label>Correo<input type="email" formControlName="email" required></label><label>Contraseña<input type="password" formControlName="password" required></label><button [disabled]="form.invalid || busy">Ingresar</button></form><p class="error" *ngIf="error">{{error}}</p></section>` })
export class LoginComponent {
  form = this.fb.nonNullable.group({ email: ['', [Validators.required, Validators.email]], password: ['', [Validators.required, Validators.minLength(8)]] });
  error = ''; busy = false;
  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}
  submit() {
    if (this.form.invalid || this.busy) return;
    const {email, password} = this.form.getRawValue(); this.busy = true; this.error = '';
    this.auth.login(email, password).subscribe({next: data => { this.busy = false; if (data.user.role === 'admin') this.router.navigate(['/']); else this.error = 'Esta cuenta no es administrativa'; }, error: e => {this.busy = false; this.error = message(e);}});
  }
}
