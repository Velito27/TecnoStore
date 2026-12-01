import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
@Component({selector:'app-root',standalone:true,imports:[CommonModule,RouterLink,RouterLinkActive,RouterOutlet],template:`<header><strong>TecnoStore / Administración</strong><nav *ngIf="auth.token"><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Inicio</a><a routerLink="/productos" routerLinkActive="active">Productos</a><a routerLink="/pedidos" routerLinkActive="active">Pedidos</a><a routerLink="/usuarios" routerLinkActive="active">Usuarios</a><button class="secondary" (click)="auth.logout()">Salir</button></nav></header><main><router-outlet></router-outlet></main>`})
export class AppComponent {constructor(public auth:AuthService){}}
