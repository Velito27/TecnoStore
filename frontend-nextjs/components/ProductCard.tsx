"use client";
import { Product, money } from '../services/api';
export default function ProductCard({product,add}:{product:Product;add:(p:Product)=>void}) {return <article className="product"><span className="category">{product.category}</span><h2>{product.name}</h2><p>{product.description}</p><strong>{money(product.price)}</strong><button onClick={()=>add(product)}>Agregar al carrito</button></article>}
