import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, User, message } from '../services/api.service';
@Component({standalone:true,imports:[CommonModule],template:`<h1>Usuarios registrados</h1><p class="error" *ngIf="error">{{error}}</p><section class="panel scroll"><table><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th></tr></thead><tbody><tr *ngFor="let u of users"><td>{{u.name}}</td><td>{{u.email}}</td><td>{{u.role}}</td></tr></tbody></table></section>`})
export class UsersComponent implements OnInit { users:User[]=[];error='';constructor(private api:ApiService){}ngOnInit(){this.api.get<User[]>('/admin/users').subscribe({next:u=>this.users=u,error:e=>this.error=message(e)});} }
