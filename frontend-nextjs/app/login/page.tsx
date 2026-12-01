"use client";
import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '../../context/store';
export default function Login(){const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);const {login}=useStore(),router=useRouter();async function submit(e:FormEvent){e.preventDefault();if(busy)return;setError('');setBusy(true);try{await login(email,password);router.push('/');}catch(e){setError((e as Error).message);}finally{setBusy(false);}}return <section className="panel auth"><h1>Iniciar sesión</h1><form onSubmit={submit}><label>Correo<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label><label>Contraseña<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} maxLength={72} autoComplete="current-password"/></label><button disabled={busy}>Ingresar</button></form>{error&&<p className="error">{error}</p>}<p>¿No tienes cuenta? <Link href="/registro">Regístrate</Link></p></section>}
