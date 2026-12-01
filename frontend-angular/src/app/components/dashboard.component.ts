import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Stats, message } from '../services/api.service';
@Component({standalone: true, imports:[CommonModule], template:`<h1>Resumen de la tienda</h1><p>Datos registrados en el sistema.</p><p class="error" *ngIf="error">{{error}}</p><div class="stats" *ngIf="stats as s"><article class="panel"><span>Usuarios</span><strong>{{s.users}}</strong></article><article class="panel"><span>Productos</span><strong>{{s.products}}</strong></article><article class="panel"><span>Pedidos</span><strong>{{s.orders}}</strong></article><article class="panel"><span>Pendientes</span><strong>{{s.pending}}</strong></article></div>`})
export class DashboardComponent implements OnInit {
  stats?: Stats; error = '';
  constructor(private api: ApiService) {}
  ngOnInit() { this.api.get<Stats>('/admin/dashboard').subscribe({next:s=>this.stats=s,error:e=>this.error=message(e)}); }
}
