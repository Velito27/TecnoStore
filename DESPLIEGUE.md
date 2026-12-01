# Despliegue

El proyecto se aloja en Railway con cuatro servicios independientes. Las aplicaciones se construyen desde la rama main del repositorio y utilizan sus respectivos Dockerfiles.

| Servicio | Directorio | Puerto |
|---|---|---|
| Backend | backend | 4000 |
| Angular | frontend-angular | 80 |
| Next.js | frontend-nextjs | 3000 |
| MongoDB | Imagen de MongoDB | 27017 (privado) |

MongoDB utiliza un volumen persistente en /data/db. El backend accede a la base mediante la red interna de Railway.

## Variables de entorno

| Servicio | Variable | Configuración |
|---|---|---|
| Backend | MONGO_URI | URI privada de MongoDB, base tecnostore y authSource=admin |
| Backend | JWT_SECRET | Clave privada de al menos 32 caracteres |
| Backend | ADMIN_EMAIL | Correo del administrador |
| Backend | ADMIN_PASSWORD | Contraseña privada |
| Backend | SEED_PRODUCTS | true |
| Backend | TRUST_PROXY | 1 |
| Backend | CORS_ORIGINS | Dominios HTTPS de Angular y Next.js separados por coma |
| Angular | API_URL | URL pública del backend con /api |
| Next.js | NEXT_PUBLIC_API_URL | URL pública del backend con /api |

Las variables de los frontends se configuran antes de la compilación. No se almacenan credenciales en el repositorio.

## Enlaces

| Aplicación | Enlace |
|---|---|
| Panel administrativo | https://angular-production-686dba99.up.railway.app |
| Tienda | https://nextjs-production-4e9af16c.up.railway.app |
| API | https://backend-production-698d9a6f.up.railway.app |
| Estado de la API | https://backend-production-698d9a6f.up.railway.app/health |

## Verificación local de MongoDB

```bash
docker compose exec mongo mongosh tecnostore --eval "db.getCollectionNames()"
docker compose exec mongo mongosh tecnostore --eval "db.products.find({}, {name:1,price:1}).limit(5).toArray()"
docker compose exec mongo mongosh tecnostore --eval "db.orders.find({}, {status:1,total:1}).limit(5).toArray()"
```

El endpoint /health comprueba la conexión entre el backend y la base de datos.
