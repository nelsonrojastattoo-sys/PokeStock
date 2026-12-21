# PokéStock

Tienda y sistema de administración de productos Pokémon Trading Card Game (TCG), desarrollado por **Nelson Rojas Arrieta** para el curso **ECN-24, Desarrollo web en entorno servidor**, Universidad Central.

## Arquitectura

- **Frontend:** Angular y TypeScript; componentes, rutas, signals, formularios y servicios `HttpClient`.
- **Backend:** Node.js, Express y Mongoose; API REST, validaciones y middleware de errores.
- **Base de datos:** MongoDB, con categorías, productos y pedidos.
- **Inventario:** las compras y cancelaciones se procesan en transacciones del backend. El frontend no descuenta existencias directamente.

![Arquitectura de PokéStock](docs/arquitectura.png)

## Requisitos

- Node.js 24 y npm.
- MongoDB Server 9 con **replica set de un nodo** activo (`rs0`) para admitir transacciones.
- Angular CLI disponible mediante las dependencias del proyecto (`npx ng`).
- Git, para clonar el repositorio.
- Navegador moderno, como Microsoft Edge o Google Chrome.

> **Importante:** MongoDB debe estar iniciado y el nodo debe ser PRIMARY. Una instalación standalone no permite las transacciones de pedidos. La configuración de `rs0` es un requisito del entorno local, no una operación que el proyecto realice automáticamente.

## Instalación desde una copia nueva

En PowerShell, dentro de una carpeta de trabajo distinta de la copia original:

```powershell
git clone --branch avance-final https://github.com/nelsonrojastattoo-sys/PokeStock.git
cd PokeStock
```

### 1. Backend

```powershell
cd backend
npm ci
Copy-Item .env.ejemplo .env
```

Revisa `backend/.env` para que coincida con tu instancia de MongoDB. Ejemplo para la base principal:

```dotenv
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_final?replicaSet=rs0
```

**No publiques `.env` ni credenciales.** El archivo `.env.ejemplo` contiene solamente valores de referencia.

Inicia la API:

```powershell
npm run dev
```

Alternativamente, `npm start` inicia el servidor sin Nodemon. La API escucha en `http://localhost:3001`.

### 2. Frontend

Abre **otra terminal** en la carpeta raíz del repositorio clonado:

```powershell
cd frontend
npm ci
npm start
```

Abre `http://localhost:4200`. Mantén las dos terminales abiertas. La API permite CORS desde `http://localhost:4200`, por lo que no debes aceptar un puerto alternativo sin ajustar esa configuración.

La URL de la API se define en **un solo lugar**: `frontend/src/environments/environment.ts` (`http://localhost:3001/api`).

## Datos de prueba: semilla segura

El script `backend/datos/semilla.js` **borra y vuelve a cargar únicamente** las colecciones de la base de pruebas `pokestock_semilla`. **Nunca lo uses como método de inicialización de `pokestock_final`.**

Desde `backend`, con MongoDB `rs0` iniciado:

```powershell
node datos/semilla.js --confirmar-semilla
```

Carga **10 categorías, 20 productos y 10 pedidos** sintéticos. Incluye casos límite, como stock cero y precio cero.

Para ejecutar la aplicación con esos datos **en la copia de prueba**, cambia temporalmente el valor de `MONGODB_URI` en `backend/.env` a:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_semilla?replicaSet=rs0
```

Reinicia el backend. **No copies los datos de prueba sobre la base principal.** Si usas la base principal en una instalación nueva, estará vacía hasta que cargues datos por la interfaz/API o restaures una copia autorizada.

## Funcionalidades

- Catálogo con búsqueda, filtro por categoría y detalle de producto.
- Carrito y creación de pedidos.
- Administración de productos e inventario.
- Administración de categorías con bloqueo de eliminación si hay productos asociados.
- Administración de pedidos y cancelación con restauración transaccional de existencias.
- Estadísticas de inventario por categoría.
- Página 404 y mensajes de validación.

## API REST

Base: `http://localhost:3001/api`.

| Método | Ruta | Función |
|---|---|---|
| GET | `/categorias` | Listar categorías |
| GET | `/categorias/:id` | Obtener categoría |
| POST | `/categorias` | Crear categoría |
| PUT | `/categorias/:id` | Actualizar categoría |
| DELETE | `/categorias/:id` | Eliminar categoría sin productos asociados |
| GET | `/productos` | Listar productos |
| GET | `/productos?categoria=CAT002` | Filtrar por categoría |
| GET | `/productos/estadisticas` | Resumen de inventario con agregación |
| GET | `/productos/:id` | Obtener producto |
| POST | `/productos` | Crear producto |
| PUT | `/productos/:id` | Actualizar producto |
| DELETE | `/productos/:id` | Eliminar producto |
| GET | `/pedidos` | Listar pedidos |
| GET | `/pedidos/:id` | Obtener pedido |
| POST | `/pedidos` | Crear pedido y descontar inventario en transacción |
| PATCH | `/pedidos/:id/estado` | Actualizar estado; cancelación controlada |
| DELETE | `/pedidos/:id` | Eliminar pedido según restricciones del backend |

Los códigos HTTP utilizados incluyen `200`, `201`, `204`, `400`, `404` y `500`. Las rutas de pedidos tienen reglas de negocio adicionales para proteger el inventario. Consulta `backend/peticiones.http` para ejemplos de solicitudes. **No ejecutes solicitudes de escritura sobre datos importantes.**

## Verificación

Desde `frontend`:

```powershell
npm run build
npm test -- --watch=false
```

Desde `backend`, con la API iniciada, consulta:

```powershell
Invoke-RestMethod http://localhost:3001/api/productos
Invoke-RestMethod http://localhost:3001/api/productos/estadisticas
```

En la instalación original se verificaron la compilación, seis pruebas automatizadas, filtros, estadísticas, errores `400/404` y flujos de compra/cancelación. **La instalación desde una copia nueva debe probarse por separado antes de la entrega.**

## Estructura

```text
PokeStock/
  frontend/                   Angular
    src/environments/         URL centralizada de API
  backend/                    Express y Mongoose
    app.js                    Rutas y middleware
    server.js                 Arranque del servidor
    config/                   Conexión a MongoDB
    controllers/              Lógica de negocio
    routes/                   Endpoints REST
    models/                   Esquemas Mongoose
    middleware/               Manejo de errores
    datos/semilla.js          Datos de prueba aislados
    peticiones.http           Ejemplos de solicitudes
    .env.ejemplo              Configuración de referencia
  docs/
    arquitectura.png          Diagrama de arquitectura
    modelo-datos.md           Relaciones y validaciones
```

## Seguridad y entrega

- No incluir `node_modules`, `.angular`, `dist` ni `.env` en el ZIP de entrega.
- No subir secretos o contraseñas al repositorio.
- Conservar los respaldos de datos fuera del repositorio cuando contengan información real.
- La versión evaluable será el último commit anterior a la fecha límite de entrega.

## Autoría

**Nelson Rojas Arrieta**  
Universidad Central | ECN-24: Desarrollo web en entorno servidor

Proyecto académico presentado por Nelson Rojas Arrieta, responsable de su implementación, pruebas y defensa.

### Herramientas de apoyo

Se utilizó **Microsoft Copilot** como herramienta de consulta y apoyo técnico durante el desarrollo y para generar el diagrama de arquitectura. Las decisiones de implementación y la explicación del funcionamiento corresponden al autor.

**Crédito del diagrama:** Visual in this file was generated with Microsoft Copilot.
