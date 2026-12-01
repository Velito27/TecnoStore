# TecnoStore

TecnoStore es una tienda de productos tecnológicos. Tiene una página para los clientes y un panel para el administrador. Los dos usan la misma API y guardan los datos en MongoDB.

## Tecnologías

- Angular 16 y TypeScript para la administración.
- React, Next.js y Context API para el catálogo, carrito y sesión del cliente.
- Node.js, Express, TypeScript y Mongoose para el backend.
- MongoDB para usuarios, productos, pedidos y sesiones.

## Ejecución local

Requisitos: Docker Desktop abierto y Node.js instalado. Desde una terminal en la carpeta del proyecto:

```bash
node configurar.mjs
docker compose up --build -d
```

El primer comando genera el archivo `.env` y muestra la contraseña del administrador. Si ya existe, puedes consultar ese archivo localmente. No lo subas a GitHub.

| Aplicación | Dirección |
|---|---|
| Panel administrativo | http://localhost:4200 |
| Tienda | http://localhost:3000 |
| Estado de la API | http://localhost:4000/health |

La cuenta de administrador se crea al iniciar el backend por primera vez. Los clientes se registran desde la tienda. También se cargan seis productos de ejemplo en MongoDB si la colección está vacía y `SEED_PRODUCTS=true`.

Para comprobar la API:

```bash
node probar.mjs
```

Esta prueba registra dos clientes y un pedido de prueba; el producto temporal se elimina al final. El pedido y los clientes quedan en la base de datos. El resultado se guarda en `evidencias/resultado-prueba.json` solo si la prueba termina correctamente.

Para detener el proyecto sin perder los datos:

```bash
docker compose down
```

No uses `down -v` si quieres conservar los registros.

## Estructura

```text
frontend-angular/   Panel, componentes, servicios y guard
frontend-nextjs/    Páginas, componentes, contexto y servicios
backend/            Rutas, controladores, modelos y middleware
```

Angular y Next.js consultan la API mediante HTTP. La API valida la información antes de guardarla en MongoDB. El precio de cada pedido se calcula en el servidor, no en el carrito.

## Base de datos

| Colección | Información |
|---|---|
| users | Nombre, correo, hash de contraseña, rol |
| products | Nombre, descripción, categoría, precio, visibilidad |
| orders | Cliente, productos, cantidades, total, estado y fecha |
| sessions | Identificador de sesión, usuario y vencimiento |

El pedido guarda una copia del nombre y precio de cada producto para mantener el historial aunque el administrador lo edite o elimine. El carrito es temporal; los pedidos registrados sí se guardan en MongoDB.

## Rutas de la API

Todas las rutas de la tabla tienen el prefijo `/api`.

| Método | Ruta | Acceso |
|---|---|---|
| POST | /auth/register | Público |
| POST | /auth/login | Público |
| GET | /auth/me | Usuario autenticado |
| POST | /auth/logout | Usuario autenticado |
| GET | /products | Público |
| GET | /admin/products | Admin |
| POST | /products | Admin |
| PUT, DELETE | /products/:id | Admin |
| POST | /orders | Cliente |
| GET | /orders | Cliente (propios) o admin (todos) |
| GET | /orders/:id | Propietario o admin |
| PATCH | /orders/:id/status | Admin |
| GET | /admin/dashboard | Admin |
| GET | /admin/users | Admin |

El inicio de sesión devuelve un JWT de ocho horas. Las rutas privadas comprueban el token y la sesión registrada en MongoDB. Al cerrar sesión se elimina el registro de sesión. Las contraseñas se protegen con bcrypt (implementación bcryptjs). El registro público solo crea clientes. El backend valida los roles, datos de entrada y orígenes CORS.

## Producción

El proyecto usa Railway para alojar las dos interfaces, la API y MongoDB. La base de datos se conecta al backend mediante la red privada.

| Aplicación | Enlace |
|---|---|
| Panel administrativo | https://angular-production-686dba99.up.railway.app |
| Tienda | https://nextjs-production-4e9af16c.up.railway.app |
| API | https://backend-production-698d9a6f.up.railway.app |
| Estado de la API | https://backend-production-698d9a6f.up.railway.app/health |

La configuración de producción se encuentra en [DESPLIEGUE.md](DESPLIEGUE.md). Las credenciales se administran mediante variables de entorno.
