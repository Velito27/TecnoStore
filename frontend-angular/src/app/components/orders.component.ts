import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Order, message } from '../services/api.service';
@Component({standalone:true,imports:[CommonModule],template:`<h1>Pedidos</h1><p class="error" *ngIf="error">{{error}}</p><section class="panel scroll"><table><thead><tr><th>Cliente</th><th>Fecha</th><th>Total</th><th>Estado</th><th>Detalle</th></tr></thead><tbody><tr *ngFor="let o of orders"><td>{{o.customer.name}}</td><td>{{o.createdAt | date:'dd/MM/yyyy HH:mm'}}</td><td>S/ {{o.total | number:'1.2-2'}}</td><td>{{o.status}}</td><td><button class="secondary" (click)="detail(o._id)">Ver</button></td></tr><tr *ngIf="!orders.length"><td colspan="5">No hay pedidos registrados.</td></tr></tbody></table></section><section class="panel" *ngIf="selected as o"><h2>Detalle del pedido</h2><p>{{o.customer.name}} · {{o.customer.email}}</p><p>Estado: {{o.status}}</p><table><thead><tr><th>Producto</th><th>Cantidad</th><th>Precio unitario</th></tr></thead><tbody><tr *ngFor="let i of o.items"><td>{{i.name}}</td><td>{{i.quantity}}</td><td>S/ {{i.price | number:'1.2-2'}}</td></tr></tbody></table><p><strong>Total: S/ {{o.total | number:'1.2-2'}}</strong></p><button *ngFor="let s of nextStates(o.status)" (click)="change(o._id,s)" [disabled]="busy">{{s}}</button> <button class="secondary" (click)="selected=undefined">Cerrar</button></section>`})
export class OrdersComponent implements OnInit {
 orders:Order[]=[];selected?:Order;error='';busy=false;
 constructor(private api:ApiService){}
 ngOnInit(){this.load();}
 load(){this.api.get<Order[]>('/orders').subscribe({next:o=>this.orders=o,error:e=>this.error=message(e)});}
 detail(id:string){this.api.get<Order>('/orders/'+id).subscribe({next:o=>this.selected=o,error:e=>this.error=message(e)});}
 nextStates(status:string){return status==='Pendiente'?['Confirmado','Cancelado']:status==='Confirmado'?['Entregado','Cancelado']:[];}
 change(id:string,status:string){this.busy=true;this.error='';this.api.patch('/orders/'+id+'/status',{status}).subscribe({next:()=>{this.busy=false;this.load();this.detail(id);},error:e=>{this.busy=false;this.error=message(e);}});}
}
