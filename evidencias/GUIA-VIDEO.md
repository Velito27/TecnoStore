# Demostración (máximo 7 minutos)

Usar los enlaces publicados, no solo localhost. Grabar con las credenciales fuera de pantalla.

| Tiempo | Qué mostrar |
|---|---|
| 0:00–0:40 | Presentar TecnoStore, abrir GitHub y mostrar las tres carpetas. |
| 0:40–1:40 | Ingresar al panel Angular, mostrar el resumen y registrar un producto. |
| 1:40–2:30 | Buscar el producto, modificar el precio y comprobar que aparece en la tienda. |
| 2:30–3:30 | Registrar un cliente, iniciar sesión y agregar el producto al carrito. |
| 3:30–4:30 | Registrar el pedido y abrir su detalle. |
| 4:30–5:20 | Cambiar su estado en el panel y comprobarlo en la tienda. Eliminar el producto de prueba. |
| 5:20–6:10 | Mostrar las colecciones de MongoDB, el endpoint /health y los servicios publicados. |
| 6:10–6:40 | Cerrar sesión y comprobar que las rutas privadas solicitan iniciar sesión. |

Explicación breve: Angular se encarga de administrar. Next.js muestra la tienda. Los dos se comunican con Express y este se conecta a MongoDB. El servidor comprueba el JWT y el rol de la cuenta antes de permitir cambios.

Capturas sugeridas: dashboard, formulario y tabla de productos, carrito, detalle del pedido, cambio de estado, colecciones MongoDB y respuesta de /health. Capturar solo cuando se hayan comprobado los resultados.
