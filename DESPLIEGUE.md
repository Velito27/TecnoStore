# Publicación del proyecto

## GitHub

Crear un repositorio vacío llamado `tecnostore` desde GitHub. Desde la terminal del proyecto:

```bash
git init
git add .
git commit -m "Proyecto TecnoStore"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/tecnostore.git
git push -u origin main
```

Antes de subirlo, verificar con `git status` que `.env` no esté entre los archivos agregados.

## Railway

Se puede publicar todo en un proyecto de Railway, con cuatro servicios. Verificar primero el costo de los servicios y el saldo de la cuenta. No usar la base local para producción.

1. Crear un proyecto y agregar MongoDB desde la plantilla de Railway. Mantener la base privada.
2. Agregar el repositorio de GitHub como servicio para el backend. Configurar el directorio raíz `/backend` para que use su Dockerfile. Generar un dominio público y configurar estas variables:

| Variable | Valor |
|---|---|
| MONGO_URI | Referencia a `MONGO_URL` de MongoDB (por ejemplo `${{MongoDB.MONGO_URL}}`, usar el nombre real del servicio) |
| JWT_SECRET | Valor aleatorio largo (generado localmente) |
| ADMIN_EMAIL | Correo del administrador |
| ADMIN_PASSWORD | Contraseña privada de al menos 12 caracteres |
| SEED_PRODUCTS | true (solo para el catálogo inicial) |
| TRUST_PROXY | 1 (solo si el proxy de Railway es el único acceso público) |
| CORS_ORIGINS | Dominios HTTPS de las dos interfaces, separados por coma y sin barra al final |

3. Agregar un servicio para Angular desde el mismo repositorio, directorio raíz `/frontend-angular`. Crear su dominio y asignar `API_URL=https://DOMINIO-BACKEND/api` como variable disponible en la compilación Docker. Su Dockerfile usa el puerto que Railway asigne en `PORT`.
4. Agregar un servicio para Next.js desde el mismo repositorio, directorio raíz `/frontend-nextjs`. Crear su dominio y asignar `NEXT_PUBLIC_API_URL=https://DOMINIO-BACKEND/api` antes de compilar. Next.js usa esa URL al generar la aplicación.
5. Actualizar los dos dominios de CORS en el backend, sin `/api`, y desplegar los servicios. Si cambias la URL del backend, recompilar los frontends.
6. Abrir `/health` en el dominio del backend. Debe responder `ok: true` y `database: connected`. Probar registro, inicio de sesión, CRUD de productos y pedidos en ambas páginas.

Los nombres de servicios, dominios y referencias dependen de la cuenta. Revisar los logs si una compilación falla. En Railway se debe seleccionar el Dockerfile de cada directorio si no se detecta automáticamente.

## Evidencia de MongoDB

En local, desde la carpeta del proyecto:

```bash
docker compose exec mongo mongosh tecnostore --eval "db.getCollectionNames()"
docker compose exec mongo mongosh tecnostore --eval "db.products.find({}, {name:1,price:1}).limit(5).toArray()"
docker compose exec mongo mongosh tecnostore --eval "db.orders.find({}, {status:1,total:1}).limit(5).toArray()"
```

En producción usar el explorador de la base o `mongosh` conectado de manera segura. Capturar las colecciones y algunos productos/pedidos, ocultando credenciales, hashes, correos y tokens. No exponer el puerto de MongoDB solo para obtener una captura.

## Enlaces para entregar

- Repositorio: pendiente de publicar.
- Panel Angular: pendiente de publicar.
- Tienda Next.js: pendiente de publicar.
- API: pendiente de publicar.
- Video: pendiente de grabar.

Angular 16 requiere una versión compatible de Node para compilar (se usa Node 18 en su Dockerfile). Es una versión antigua exigida por el curso; para un negocio real se debería migrar a una versión con soporte. El entorno Docker local no publica MongoDB y no se debe reutilizar como entorno público.
