# PokeStock - Frontend Angular

## 1. Descripción

Este directorio contiene la aplicación frontend de PokeStock, desarrollada con Angular 22 y TypeScript para el Avance 2 del proyecto final del curso ECN-24 - Desarrollo Web en Entorno Servidor.

PokeStock permite administrar un catálogo de productos Pokémon Trading Card Game (TCG), incluyendo cartas individuales, sobres, Elite Trainer Box y Booster Box.

Durante este avance, la aplicación utiliza `json-server` como API REST de prueba y el archivo `db.json` para almacenar los productos.

La conexión definitiva con Express y MongoDB se implementará en la entrega final.

## 2. Tecnologías utilizadas

- Angular CLI 22.2.0
- Angular
- TypeScript
- HTML y CSS
- Angular Router
- HttpClient
- Signals y computed
- Pipes
- Formularios con FormsModule
- json-server
- Vitest para pruebas automatizadas

## 3. Funcionalidades implementadas

### Gestión de productos

La aplicación permite:

1. Listar productos.
2. Consultar el detalle de un producto.
3. Registrar productos nuevos.
4. Editar productos existentes.
5. Eliminar productos.

Las operaciones utilizan `ProductoService`, que se comunica con `json-server` mediante solicitudes HTTP.

### Navegación

La aplicación contiene las siguientes rutas:

| Ruta | Función |
|---|---|
| `/` | Página de inicio |
| `/productos` | Catálogo de productos |
| `/productos/nuevo` | Registrar producto |
| `/productos/editar/:id` | Editar producto |
| `/productos/:id` | Consultar detalle |
| `**` | Página de error 404 |

Se utiliza Angular Router con `routerLink`, `routerLinkActive`, `loadComponent` y `withComponentInputBinding()`.

### Características de Angular

- Componentes reutilizables mediante `input()` y `output()`.
- Signals para administrar información reactiva.
- `computed()` para calcular indicadores del inventario.
- Directivas `@if`, `@for`, `track` y `@empty`.
- `CurrencyPipe` para mostrar precios en colones costarricenses.
- Pipe personalizado `estadoStock`.
- Clases CSS dinámicas para representar la disponibilidad.
- Formularios con validaciones.
- Estados de carga y manejo de errores HTTP.

## 4. Requisitos

Para ejecutar el frontend se necesita:

- Node.js.
- npm.
- Angular CLI.

MongoDB no es necesario para ejecutar esta versión del frontend.

## 5. Instalación

Desde la carpeta principal del repositorio, ingresar a `frontend`:

```bash
cd frontend
```

Instalar las dependencias:

```bash
npm install
```

## 6. Iniciar json-server

Abrir una terminal dentro de `frontend` y ejecutar:

```bash
npx json-server db.json --port 3000
```

La API estará disponible en:

http://localhost:3000/productos

Este servidor utiliza `db.json` para almacenar los productos.

Debe permanecer ejecutándose mientras se utiliza la aplicación.

## 7. Iniciar Angular

Abrir una segunda terminal dentro de `frontend` y ejecutar:

```bash
ng serve
```

Después, abrir en el navegador:

http://localhost:4200

Es necesario mantener funcionando simultáneamente Angular y `json-server`.

## 8. Estructura principal

```text
frontend/
|
|-- src/
|   |-- app/
|   |   |-- components/
|   |   |   |-- header/
|   |   |   |-- footer/
|   |   |   |-- inicio/
|   |   |   |-- productos/
|   |   |   |-- producto-tarjeta/
|   |   |   |-- producto-detalle/
|   |   |   |-- producto-formulario/
|   |   |   |-- pagina-no-encontrada/
|   |   |
|   |   |-- models/
|   |   |-- pipes/
|   |   |-- services/
|   |   |
|   |   |-- app.ts
|   |   |-- app.html
|   |   |-- app.css
|   |   |-- app.routes.ts
|   |   |-- app.config.ts
|   |
|   |-- index.html
|   |-- main.ts
|   |-- styles.css
|
|-- db.json
|-- angular.json
|-- package.json
|-- package-lock.json
|-- README.md
```

### Componentes

Los componentes organizan las diferentes pantallas y elementos visuales de PokeStock.

Cada componente tiene archivos TypeScript, HTML y CSS.

- **TypeScript:** controla el comportamiento.
- **HTML:** define el contenido mostrado.
- **CSS:** controla la apariencia.
- **spec.ts:** contiene pruebas automatizadas, cuando corresponde.

### Modelos

La carpeta `models` contiene las definiciones TypeScript de Producto, Categoría, Pedido e Identificable.

### Servicios

La carpeta `services` contiene `producto.ts`, donde se implementa `ProductoService`.

Este servicio utiliza `HttpClient` para consultar y modificar los productos mediante solicitudes HTTP.

### Pipes

La carpeta `pipes` contiene el pipe personalizado que permite representar el estado del inventario.

## 9. Comunicación con json-server

El funcionamiento general es:

1. El usuario realiza una acción en Angular.
2. Un componente solicita la operación a `ProductoService`.
3. El servicio utiliza `HttpClient`.
4. La solicitud llega a `json-server`.
5. El servidor consulta o modifica `db.json`.
6. Angular recibe la respuesta y actualiza la pantalla.

Las operaciones principales utilizan:

- `GET`: consultar productos.
- `POST`: registrar productos.
- `PUT`: actualizar productos.
- `DELETE`: eliminar productos.

## 10. Validaciones y manejo de errores

El formulario comprueba:

- Que el nombre no esté vacío.
- Que el precio sea mayor que cero.
- Que el stock sea un número entero no negativo.

La aplicación también contempla:

- Mensajes durante la carga de información.
- Errores al consultar productos.
- Errores al registrar productos.
- Errores al actualizar productos.
- Errores al eliminar productos.

Si `json-server` está detenido, el catálogo muestra un mensaje indicando que no fue posible recuperar los datos.

## 11. Compilar el proyecto

Desde `frontend`, ejecutar:

```bash
ng build
```

Los archivos generados se almacenan en `dist`.

## 12. Pruebas automatizadas

El proyecto utiliza Vitest para ejecutar pruebas automatizadas.

Para ejecutarlas una sola vez:

```bash
ng test --watch=false
```

Al finalizar el Avance 2 se verificaron:

- 5 archivos de pruebas.
- 9 pruebas aprobadas.
- 0 pruebas fallidas.

Las pruebas se encuentran en:

- `src/app/app.spec.ts`
- `src/app/components/header/header.spec.ts`
- `src/app/components/footer/footer.spec.ts`
- `src/app/components/inicio/inicio.spec.ts`
- `src/app/components/pagina-no-encontrada/pagina-no-encontrada.spec.ts`

Estas pruebas comprueban aspectos específicos de los componentes. No sustituyen las pruebas manuales del CRUD.

## 13. Estado del frontend

El frontend del Avance 2 incluye:

- Navegación entre páginas.
- Catálogo de productos.
- CRUD completo de productos.
- Componentes reutilizables.
- Servicios HTTP.
- Signals y computed.
- Pipes.
- Validaciones.
- Manejo de errores.
- Página 404.

Actualmente utiliza `json-server`.

La conexión con una API propia desarrollada con Express y MongoDB corresponde a la entrega final.

## 14. Repositorio

Repositorio principal:

https://github.com/nelsonrojastattoo-sys/PokeStock

Rama correspondiente al Avance 2:

https://github.com/nelsonrojastattoo-sys/PokeStock/tree/avance-2

## 15. Autor

Nelson Gerardo Rojas Arrieta

Curso ECN-24 - Desarrollo Web en Entorno Servidor.

Universidad Central.