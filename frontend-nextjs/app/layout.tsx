import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { StoreProvider } from '../context/store';
import Nav from '../components/Nav';
import './globals.css';
export const metadata: Metadata = { title:'TecnoStore',description:'Tienda de productos tecnológicos' };
export default function Layout({children}:{children:ReactNode}){return <html lang="es"><body><StoreProvider><Nav/><main>{children}</main><footer>TecnoStore · Tienda de tecnología</footer></StoreProvider></body></html>}
