import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const local = Object.fromEntries(readFileSync('.env', 'utf8').split(/\r?\n/).filter(l=>l.includes('=')).map(l=>[l.slice(0,l.indexOf('=')),l.slice(l.indexOf('=')+1)]));
const base = (process.env.TEST_API || 'http://localhost:4000').replace(/\/$/, '');
const results = [];
async function call(path, method='GET', data, token, expected=200){
  const res = await fetch(base+path,{method,headers:{...(data!==undefined?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},...(data!==undefined?{body:JSON.stringify(data)}:{})});
  assert.equal(res.status,expected,method+' '+path+' (HTTP '+res.status+')');
  results.push({method,path,status:res.status});
  return res.status===204?null:res.json();
}
try {
  const health=await call('/health');assert.equal(health.database,'connected');
  const admin=(await call('/api/auth/login','POST',{email:local.ADMIN_EMAIL,password:local.ADMIN_PASSWORD})).token;
  const email='prueba-'+Date.now()+'@example.test';const password='ClientePrueba123!';
  await call('/api/auth/register','POST',{name:'Cliente prueba',email,password,role:'admin'},undefined,201);
  const login=await call('/api/auth/login','POST',{email,password});assert.equal(login.user.role,'cliente');const client=login.token;
  const product={name:'Producto prueba '+Date.now(),category:'Prueba',description:'Registro temporal de integración',price:10.25,active:true};
  await call('/api/admin/dashboard','GET',undefined,client,403);
  await call('/api/products','POST',product,client,403);
  const p=await call('/api/products','POST',product,admin,201);
  const found=await call('/api/products?q='+encodeURIComponent(product.name));assert.ok(found.some(x=>x._id===p._id));
  await call('/api/products/'+p._id,'PUT',{...product,price:12.50},admin);
  const o=await call('/api/orders','POST',{items:[{product:p._id,quantity:2}],total:0.01},client,201);assert.equal(o.total,25);
  const mine=await call('/api/orders','GET',undefined,client);assert.ok(mine.some(x=>x._id===o._id));
  const email2='otro-'+Date.now()+'@example.test';await call('/api/auth/register','POST',{name:'Otro cliente',email:email2,password},undefined,201);const other=(await call('/api/auth/login','POST',{email:email2,password})).token;
  await call('/api/orders/'+o._id,'GET',undefined,other,404);
  await call('/api/orders/'+o._id+'/status','PATCH',{status:'Confirmado'},client,403);
  await call('/api/orders/'+o._id+'/status','PATCH',{status:'Confirmado'},admin);
  const detail=await call('/api/orders/'+o._id,'GET',undefined,client);assert.equal(detail.status,'Confirmado');
  await call('/api/orders/'+o._id+'/status','PATCH',{status:'Entregado'},admin);
  await call('/api/products/'+p._id,'DELETE',undefined,admin,204);
  const after=await call('/api/orders/'+o._id,'GET',undefined,client);assert.equal(after.items[0].name,product.name);
  await call('/api/admin/dashboard','GET',undefined,admin);await call('/api/admin/users','GET',undefined,admin);
  await call('/api/auth/logout','POST',{},client);await call('/api/auth/me','GET',undefined,client,401);
  await call('/api/auth/logout','POST',{},other);await call('/api/auth/logout','POST',{},admin);
  console.log('Prueba completada: '+results.length+' solicitudes.');
  mkdirSync('evidencias',{recursive:true});writeFileSync('evidencias/resultado-prueba.json',JSON.stringify({date:new Date().toISOString(),base,results},null,2));
} catch(err){console.error(err);process.exitCode=1;}
