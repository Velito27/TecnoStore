import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { ApiService, Product, message } from '../services/api.service';
@Component({standalone:true, imports:[CommonModule,ReactiveFormsModule,FormsModule], template:`
<h1>Productos</h1><p class="error" *ngIf="error">{{error}}</p><p class="notice" *ngIf="notice">{{notice}}</p>
<section class="panel"><h2>{{editing ? 'Editar producto' : 'Nuevo producto'}}</h2><form [formGroup]="form" (ngSubmit)="save()" class="fields"><label>Nombre<input formControlName="name"></label><label>Categoría<input formControlName="category"></label><label>Precio (S/)<input type="number" min="0.01" step="0.01" formControlName="price"></label><label>Descripción<textarea formControlName="description"></textarea></label><label class="check"><input type="checkbox" formControlName="active"> Visible en catálogo</label><div><button [disabled]="form.invalid || busy">Guardar</button> <button type="button" class="secondary" (click)="reset()">Limpiar</button></div></form></section>
<section class="panel"><h2>Listado</h2><div class="filters"><input placeholder="Buscar producto" [(ngModel)]="q" (keyup.enter)="load()"><input placeholder="Categoría exacta" [(ngModel)]="category" (keyup.enter)="load()"><button (click)="load()">Buscar</button></div><div class="scroll"><table><thead><tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Visible</th><th>Acciones</th></tr></thead><tbody><tr *ngFor="let p of products"><td>{{p.name}}</td><td>{{p.category}}</td><td>S/ {{p.price | number:'1.2-2'}}</td><td>{{p.active ? 'Sí' : 'No'}}</td><td><button class="secondary" (click)="edit(p)">Editar</button> <button class="danger" (click)="remove(p)">Eliminar</button></td></tr><tr *ngIf="!products.length"><td colspan="5">No hay productos.</td></tr></tbody></table></div></section>`})
export class ProductsComponent implements OnInit {
  products: Product[]=[]; q=''; category=''; editing=''; error=''; notice=''; busy=false;
  form=this.fb.nonNullable.group({name:['',[Validators.required,Validators.minLength(2),Validators.maxLength(100)]],category:['',[Validators.required,Validators.minLength(2),Validators.maxLength(50)]],description:['',[Validators.required,Validators.minLength(3),Validators.maxLength(500)]],price:[0,[Validators.required,Validators.min(0.01),Validators.max(100000)]],active:[true]});
  constructor(private fb:FormBuilder,private api:ApiService){}
  ngOnInit(){this.load();}
  load(){this.error=''; const params=new URLSearchParams({q:this.q,category:this.category});this.api.get<Product[]>('/admin/products?'+params).subscribe({next:p=>this.products=p,error:e=>this.error=message(e)});}
  reset(){this.editing='';this.form.reset({name:'',category:'',description:'',price:0,active:true});}
  edit(p:Product){this.editing=p._id;this.form.patchValue(p);this.notice='';}
  save(){if(this.form.invalid||this.busy)return;this.busy=true;this.error='';this.notice='';const data=this.form.getRawValue();const req=this.editing?this.api.put<Product>('/products/'+this.editing,data):this.api.post<Product>('/products',data);req.subscribe({next:()=>{this.busy=false;this.notice='Producto guardado';this.reset();this.load();},error:e=>{this.busy=false;this.error=message(e);}});}
  remove(p:Product){if(!confirm('¿Eliminar '+p.name+'?'))return;this.api.delete('/products/'+p._id).subscribe({next:()=>{if(this.editing===p._id)this.reset();this.notice='Producto eliminado';this.load();},error:e=>this.error=message(e)});}
}
