# PokeStock

## Proyecto final - Avance 2

**Curso:** ECN-24 - Desarrollo Web en Entorno Servidor  
**Estudiante:** Nelson Gerardo Rojas Arrieta  
**Repositorio:** https://github.com/nelsonrojastattoo-sys/PokeStock  
**Rama de desarrollo:** `avance-2`

## 1. Descripción

PokeStock es una aplicación web para la administración de productos Pokémon Trading Card Game (TCG).

Permite consultar y gestionar el inventario de cartas individuales, sobres, Elite Trainer Box y Booster Box.

El proyecto comenzó durante el Avance 1 y continúa desarrollándose en el Avance 2.

## 2. Tecnologías utilizadas

- Angular
- TypeScript
- Node.js
- npm
- Angular CLI
- HttpClient
- json-server
- MongoDB
- MongoDB Shell (mongosh)
- Git y GitHub

**Nota:** Durante el Avance 2, Angular utiliza `json-server` como API REST temporal. MongoDB se utiliza para desarrollar y probar el modelo de datos. La integración mediante Express y Mongoose corresponde a una etapa posterior.

## 3. Funcionalidades implementadas

### Gestión de productos

La aplicación permite realizar las cinco operaciones principales del CRUD:

1. Listar productos.
2. Consultar el detalle de un producto.
3. Registrar productos.
4. Editar productos.
5. Eliminar productos.

Las operaciones se realizan mediante HTTP utilizando `ProductoService`.

### Navegación

La aplicación incluye:

- Página de inicio.
- Catálogo de productos.
- Registro de productos.
- Edición de productos.
- Detalle de productos.
- Página de error 404.

Se utiliza Angular Router con `routerLink`, `routerLinkActive` y carga diferida mediante `loadComponent`.

### Características Angular

- Componentes reutilizables con `input()` y `output()`.
- Signals para administrar el estado.
- `computed()` para calcular indicadores del inventario.
- Directivas `@if`, `@for` con `track` y `@empty`.
- `CurrencyPipe` para mostrar precios en colones costarricenses.
- Pipe personalizado `estadoStock`.
- Clases CSS dinámicas según la disponibilidad.
- Formularios con validaciones.
- Estados de carga y manejo de errores HTTP.

## 4. Requisitos para ejecutar el proyecto

Se necesita tener instalado:

- Node.js y npm.
- Angular CLI.
- Git.

Para probar el modelo MongoDB también se necesita:

- MongoDB Server.
- MongoDB Shell (mongosh).

## 5. Descargar el proyecto

Clonar el repositorio:

```bash
git clone https://github.com/nelsonrojastattoo-sys/PokeStock.git
```

Entrar en el proyecto:

```bash
cd PokeStock
```

Seleccionar la rama del Avance 2:

```bash
git switch avance-2
```

## 6. Instalar dependencias

Desde la carpeta principal del repositorio:

```bash
cd frontend
npm install
```

## 7. Iniciar json-server

Abrir una terminal dentro de `frontend` y ejecutar:

```bash
npx json-server db.json --port 3000
```

La API estará disponible en:

http://localhost:3000/productos

Este servidor proporciona los datos utilizados por el catálogo y las operaciones CRUD.

## 8. Iniciar Angular

Mantener `json-server` funcionando.

Abrir una segunda terminal dentro de `frontend` y ejecutar:

```bash
ng serve
```

Abrir en el navegador:

http://localhost:4200

Ambos servidores deben permanecer ejecutándose simultáneamente.

## 9. Compilar Angular

Desde `frontend`, ejecutar:

```bash
ng build
```

La compilación genera los archivos de producción dentro de la carpeta `dist`.

## 10. Estructura del repositorio

```text
PokeStock/
|
|-- frontend/
|   |-- src/
|   |   |-- app/
|   |       |-- components/
|   |       |-- models/
|   |       |-- pipes/
|   |       |-- services/
|   |
|   |-- db.json
|   |-- package.json
|   |-- README.md
|
|-- prototipo-ts/
|-- bocetos/
|-- docs/
|   |-- modelo-datos.md
|
|-- datos/
|   |-- semilla.js
|
|-- README.md
|-- .gitignore
```

## 11. Modelo de datos MongoDB

El modelo de datos utiliza tres colecciones:

- `categorias`
- `productos`
- `pedidos`

Cada producto contiene una referencia a su categoría mediante `categoriaId`.

Los pedidos contienen referencias a productos mediante un arreglo de identificadores.

La documentación se encuentra en:

`docs/modelo-datos.md`

## 12. Ejecutar la semilla MongoDB

Primero se debe iniciar MongoDB Server.

Desde la raíz del repositorio, ejecutar:

```bash
mongosh "mongodb://127.0.0.1:27017" datos/semilla.js
```

El script:

1. Selecciona la base de datos `pokestock`.
2. Crea las colecciones necesarias.
3. Elimina los documentos anteriores de las tres colecciones.
4. Inserta cinco categorías.
5. Inserta cinco productos.
6. Inserta cinco pedidos.
7. Muestra las cantidades insertadas.

**Advertencia:** El script reemplaza los datos existentes en las colecciones `categorias`, `productos` y `pedidos` de la base `pokestock`. Debe ejecutarse únicamente en un entorno de prueba.

El script fue probado con MongoDB Shell y se verificaron los 15 documentos mediante MongoDB Compass.

## 13. Manejo de errores

La aplicación muestra mensajes de carga durante las consultas HTTP.

Si `json-server` no está disponible, el catálogo muestra un mensaje indicando que no se pudieron cargar los productos.

Las operaciones de registro, edición y eliminación también contemplan el manejo de errores.

## 14. Prototipo TypeScript del Avance 1

El prototipo original se conserva en `prototipo-ts`.

Para ejecutarlo:

```bash
cd prototipo-ts
npm install
npm run build
npm start
```

Este prototipo contiene modelos TypeScript y lógica de negocio desarrollados durante el Avance 1.

## 15. Estado del proyecto

### Avance 1

Completado.

Incluye propuesta, requerimientos, modelos TypeScript, prototipo, bocetos y aplicación Angular inicial.

### Avance 2

Implementación desarrollada:

- Frontend Angular navegable.
- CRUD completo con `json-server`.
- Servicio HTTP.
- Componentes reutilizables.
- Pipes.
- Signals y `computed`.
- Manejo de errores.
- Modelo MongoDB documentado.
- Script de semilla probado.

La API definitiva con Express y MongoDB corresponde a una etapa posterior del proyecto.

## 16. Video de demostración del Avance 2

Se preparó una demostración del funcionamiento de PokeStock correspondiente al segundo avance del proyecto.

El video presenta:

- Navegación por las páginas de la aplicación.
- Consulta del catálogo y detalle de productos.
- Registro de productos.
- Edición y eliminación de productos.
- Comunicación de Angular con `json-server`.
- Manejo de errores.
- Explicación general del modelo de datos MongoDB.

**Video de demostración:**

[Nelson Rojas - Avance 02 (YouTube)](https://youtu.be/-hRk69ktFe8)

**Repositorio del Avance 2:**

https://github.com/nelsonrojastattoo-sys/PokeStock/tree/avance-2

## 17. Autor

Nelson Gerardo Rojas Arrieta

Proyecto académico desarrollado para el curso ECN-24 - Desarrollo Web en Entorno Servidor.