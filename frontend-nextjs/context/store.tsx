"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { api, Product, User } from '../services/api';
export interface CartItem { product: Product; quantity: number }
interface Store { user: User | null; token: string; ready: boolean; cart: CartItem[]; login: (email:string,password:string)=>Promise<void>; logout:()=>Promise<void>; add:(p:Product)=>void; quantity:(id:string,n:number)=>void; clearCart:()=>void }
const Context = createContext<Store | null>(null);
export function StoreProvider({children}:{children:ReactNode}) {
  const [user,setUser]=useState<User|null>(null),[token,setToken]=useState(''),[ready,setReady]=useState(false),[cart,setCart]=useState<CartItem[]>([]);
  function clearSession(){sessionStorage.removeItem('tecno-client-token');setUser(null);setToken('');setCart([]);}
  useEffect(()=>{
    const saved=sessionStorage.getItem('tecno-client-token');
    window.addEventListener('tecno-session-expired',clearSession);
    if(saved) api<User>('/auth/me','GET',undefined,saved).then(u=>{if(u.role==='cliente'){setToken(saved);setUser(u);}else clearSession();}).catch(clearSession).finally(()=>setReady(true));
    else setReady(true);
    return ()=>window.removeEventListener('tecno-session-expired',clearSession);
  },[]);
  async function login(email:string,password:string){
    const data=await api<{token:string;user:User}>('/auth/login','POST',{email,password});
    if(data.user.role!=='cliente'){await api('/auth/logout','POST',{},data.token).catch(()=>{});throw new Error('Usa el panel administrativo para esta cuenta');}
    sessionStorage.setItem('tecno-client-token',data.token);setUser(data.user);setToken(data.token);
  }
  async function logout(){try{if(token)await api('/auth/logout','POST',{},token);}finally{clearSession();}}
  function add(product:Product){setCart(old=>{const existing=old.find(i=>i.product._id===product._id);return existing?old.map(i=>i.product._id===product._id?{product,quantity:Math.min(50,i.quantity+1)}:i):old.length<30?[...old,{product,quantity:1}]:old;});}
  function quantity(id:string,n:number){setCart(old=>n<=0?old.filter(i=>i.product._id!==id):old.map(i=>i.product._id===id?{...i,quantity:Math.min(50,Math.max(1,Math.floor(n)||1))}:i));}
  return <Context.Provider value={{user,token,ready,cart,login,logout,add,quantity,clearCart:()=>setCart([])}}>{children}</Context.Provider>;
}
export function useStore(){const store=useContext(Context);if(!store)throw new Error('Falta StoreProvider');return store;}
