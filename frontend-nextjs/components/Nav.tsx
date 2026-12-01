"use client";
import Link from 'next/link';
import { useStore } from '../context/store';
import { useRouter } from 'next/navigation';
export default function Nav(){const {user,cart,logout,ready}=useStore();const router=useRouter();return <header><div className="nav"><Link className="brand" href="/">TecnoStore</Link><nav><Link href="/">Productos</Link><Link href="/carrito">Carrito ({cart.reduce((s,i)=>s+i.quantity,0)})</Link>{ready&&(user?<><Link href="/pedidos">Mis pedidos</Link><span>{user.name}</span><button className="light" onClick={async()=>{try{await logout();}catch{}router.push('/');}}>Salir</button></>:<Link href="/login">Ingresar</Link>)}</nav></div></header>}
