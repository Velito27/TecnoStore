"use client";
import { useEffect, useState, FormEvent } from 'react';
import { api, Product } from '../services/api';
import { useStore } from '../context/store';
import ProductCard from '../components/ProductCard';
export default function Home(){
  const [products,setProducts]=useState<Product[]>([]),[categories,setCategories]=useState<string[]>([]),[q,setQ]=useState(''),[category,setCategory]=useState(''),[error,setError]=useState(''),[notice,setNotice]=useState(''),[loading,setLoading]=useState(true);
  const {add}=useStore();
  async function load(search='',cat=''){setLoading(true);setError('');try{const p=await api<Product[]>('/products?'+new URLSearchParams({q:search,category:cat}));setProducts(p);if(!search&&!cat)setCategories([...new Set(p.map(i=>i.category))]);}catch(e){setError((e as Error).message);}finally{setLoading(false);}}
  useEffect(()=>{void load();},[]);
  function search(e:FormEvent){e.preventDefault();void load(q,category);}
  return <><section className="intro"><h1>Productos tecnológicos</h1><p>Encuentra accesorios y equipos para tu computadora.</p></section><form className="filters" onSubmit={search}><input aria-label="Buscar" placeholder="Buscar producto" value={q} onChange={e=>setQ(e.target.value)}/><select aria-label="Categoría" value={category} onChange={e=>setCategory(e.target.value)}><option value="">Todas las categorías</option>{categories.map(c=><option key={c}>{c}</option>)}</select><button>Buscar</button><button className="light" type="button" onClick={()=>{setQ('');setCategory('');void load();}}>Limpiar</button></form>{error&&<p className="error">{error}</p>}{notice&&<p className="notice" role="status">{notice}</p>}{loading?<p>Cargando productos...</p>:<div className="grid">{products.map(p=><ProductCard key={p._id} product={p} add={p=>{add(p);setNotice(p.name+' agregado al carrito');}}/>)}{!products.length&&!error&&<p>No se encontraron productos.</p>}</div>}</>;
}
