"use client";
import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../context/store';
export default function Private({children}:{children:ReactNode}){const {ready,user}=useStore(),router=useRouter();useEffect(()=>{if(ready&&!user)router.replace('/login');},[ready,user,router]);if(!ready||!user)return <p>Verificando sesión...</p>;return <>{children}</>;}
