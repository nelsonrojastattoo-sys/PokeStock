# PokéStock

## Proyecto Final - Desarrollo Web en Entorno Servidor

**Autor:** Nelson Gerardo Rojas Arrieta  
**Universidad:** Universidad Central  
**Curso:** ECN-24 - Desarrollo Web en Entorno Servidor  
**Proyecto:** PokéStock  
**Entrega final:** 27 de diciembre de 2026  

**Repositorio GitHub:** https://github.com/nelsonrojastattoo-sys/PokeStock

**Video de defensa:** https://www.youtube.com/watch?v=NHXmTrEKVfg

**Duración de la defensa:** 44 minutos y 19 segundos.

---

## 1. Descripción del proyecto

PokéStock es una aplicación web desarrollada para la gestión y comercialización de productos relacionados con Pokémon Trading Card Game (TCG).

El proyecto combina una tienda virtual con un sistema de administración que permite gestionar productos, categorías, inventario y pedidos.

La aplicación está diseñada para facilitar la organización de un catálogo de productos Pokémon TCG y centralizar las operaciones necesarias para administrar una tienda especializada.

### Problema que resuelve

La administración manual de productos, existencias y pedidos puede generar dificultades como:

- Falta de control del inventario.
- Información de productos desactualizada.
- Dificultad para organizar productos por categorías.
- Errores al registrar compras.
- Problemas para controlar las existencias disponibles.
- Dificultad para consultar pedidos y su estado.

PokéStock busca resolver estas necesidades mediante una aplicación que centraliza la información y automatiza operaciones importantes.

### Usuarios de la aplicación

La aplicación está orientada principalmente a:

- Personas interesadas en adquirir productos Pokémon TCG.
- Coleccionistas de cartas y productos sellados.
- Administradores de tiendas especializadas.
- Personas encargadas del inventario y procesamiento de pedidos.

---

## 2. Arquitectura del sistema

PokéStock utiliza una arquitectura cliente-servidor.

### Frontend

Desarrollado con:

- Angular.
- TypeScript.
- HTML.
- CSS.
- Angular Router.
- Signals y computed.
- Servicios inyectables.
- HttpClient.
- Formularios y validaciones.
- Pipes personalizados.

El frontend proporciona la interfaz gráfica y permite a los usuarios interactuar con las funcionalidades del sistema.

### Backend

Desarrollado con:

- Node.js.
- Express.
- JavaScript.
- Mongoose.
- API REST.
- Middleware de validación y manejo de errores.

El backend procesa las solicitudes recibidas desde Angular, ejecuta las reglas de negocio y realiza las operaciones necesarias sobre MongoDB.

### Base de datos

Se utiliza MongoDB para almacenar:

- Categorías.
- Productos.
- Pedidos.

Durante el desarrollo y las verificaciones finales se utilizaron dos bases de datos.

**Base de datos principal:**

`pokestock_final`

Esta base se utiliza para el funcionamiento de la aplicación y corresponde al catálogo mostrado durante la demostración funcional inicial.

**Base de datos de pruebas de inicialización:**

`pokestock_semilla`

Esta base se utilizó para demostrar la carga de datos mediante el script `semilla.js`.

Mongoose permite definir los esquemas, validar los datos y realizar operaciones sobre las colecciones.

### Comunicación entre componentes

El flujo general de información es:

Angular → HttpClient → API REST Express → Mongoose → MongoDB

Las respuestas regresan desde MongoDB hacia Express y posteriormente al frontend Angular.

### Diagrama de arquitectura

El diagrama de arquitectura del sistema se encuentra en:

`docs/arquitectura.png`

---

## 3. Funcionalidades principales

### Catálogo de productos

- Visualización de productos disponibles.
- Búsqueda de productos.
- Filtrado por categorías.
- Consulta de información detallada.
- Visualización de precios.
- Consulta de existencias.

### Carrito de compras

- Agregar productos.
- Consultar productos seleccionados.
- Modificar cantidades.
- Eliminar productos del carrito.
- Calcular importes.
- Registrar pedidos.

### Administración de productos

- Listar productos.
- Crear productos.
- Editar información.
- Actualizar precios.
- Modificar existencias.
- Eliminar productos.
- Consultar estadísticas de inventario.

### Administración de categorías

- Consultar categorías.
- Crear categorías.
- Actualizar categorías.
- Eliminar categorías cuando las reglas de negocio lo permiten.

### Administración de pedidos

- Registrar pedidos.
- Consultar pedidos existentes.
- Visualizar detalles.
- Actualizar estados.
- Cancelar pedidos.
- Restaurar existencias cuando corresponde.

### Validaciones y errores

La aplicación incluye:

- Validaciones de formularios.
- Validaciones del backend.
- Mensajes de error.
- Respuestas HTTP.
- Manejo de recursos inexistentes.
- Página 404 para rutas no encontradas.

---

## 4. Requisitos para ejecutar el proyecto

El entorno utilizado durante el desarrollo incluye:

- Node.js 24.
- npm.
- Angular CLI mediante las dependencias del proyecto.
- MongoDB Server 9.
- MongoDB Compass.
- Git.
- Visual Studio Code.
- Navegador web moderno.

### Requisito importante de MongoDB

MongoDB debe estar configurado con un replica set denominado:

`rs0`

Esto permite utilizar transacciones en operaciones relacionadas con pedidos e inventario.

El nodo debe encontrarse en estado PRIMARY.

---

## 5. Instalación del proyecto

### Clonar el repositorio

Desde PowerShell:

```powershell
git clone --branch avance-final https://github.com/nelsonrojastattoo-sys/PokeStock.git
cd PokeStock
```

### Configurar el backend

Entrar a la carpeta:

```powershell
cd backend
```

Instalar las dependencias:

```powershell
npm ci
```

Crear el archivo de configuración:

```powershell
Copy-Item .env.ejemplo .env
```

Configurar las variables de entorno.

Archivo:

`backend/.env`

Contenido:

```dotenv
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_final?replicaSet=rs0
```

Esta configuración conecta el backend con la base de datos principal de PokéStock.

### Preparación de los datos iniciales

El proyecto conserva dos archivos de catálogo con propósitos diferentes.

**Catálogo utilizado por la aplicación principal:**

`backend/datos/catalogo-inicial-anterior.json`

Contiene:

- 4 categorías.
- 18 productos.
- 9 pedidos.

Total: 31 documentos.

Este catálogo corresponde a los datos utilizados durante la demostración funcional inicial de `pokestock_final`.

**Catálogo utilizado para las pruebas de inicialización:**

`backend/datos/catalogo-inicial.json`

Contiene:

- 10 categorías.
- 20 productos.
- 11 pedidos.

Total: 41 documentos.

Este archivo se utilizó durante la prueba del script `semilla.js` sobre la base de datos `pokestock_semilla`.

La selección de la base de datos depende de la variable `MONGODB_URI` configurada en el backend.

### Iniciar el backend

Desde la carpeta backend:

```powershell
npm run dev
```

El servidor utiliza el puerto 3001.

También puede iniciarse sin Nodemon mediante:

```powershell
npm start
```

### Configurar el frontend

Abrir otra terminal desde la raíz del proyecto.

```powershell
cd frontend
npm ci
```

Iniciar Angular:

```powershell
npm start
```

La aplicación estará disponible en:

http://localhost:4200

La API estará disponible en:

http://localhost:3001/api

La URL base de la API se configura en:

`frontend/src/environments/environment.ts`

**Importante:** Mantener abiertas las terminales del frontend y del backend mientras se utiliza la aplicación.

---

## 6. Base de datos del proyecto

PokéStock utiliza MongoDB como sistema de almacenamiento.

### Colecciones principales

El proyecto utiliza tres colecciones:

- Categorías.
- Productos.
- Pedidos.

### Base de datos principal: pokestock_final

La base de datos principal se denomina:

`pokestock_final`

Esta base se utiliza para el funcionamiento de la aplicación y contiene el catálogo presentado durante la demostración funcional inicial de la defensa audiovisual.

Los datos iniciales de esta versión se encuentran en:

`backend/datos/catalogo-inicial-anterior.json`

### Datos de pokestock_final

| Colección | Registros |
|---|---:|
| Categorías | 4 |
| Productos | 18 |
| Pedidos | 9 |
| **Total** | **31** |

Estos registros corresponden al catálogo utilizado durante la navegación funcional, las operaciones CRUD y la revisión mediante MongoDB Compass.

La demostración comienza en el minuto 03:02 de la defensa audiovisual.

### Base de datos de pruebas: pokestock_semilla

La segunda base de datos se denomina:

`pokestock_semilla`

Esta base se utilizó para demostrar el funcionamiento del script de inicialización `semilla.js`.

Los datos utilizados provienen del archivo:

`backend/datos/catalogo-inicial.json`

### Datos de pokestock_semilla

| Colección | Registros |
|---|---:|
| Categorías | 10 |
| Productos | 20 |
| Pedidos | 11 |
| **Total** | **41** |

Estos registros corresponden al catálogo utilizado durante las pruebas finales de inicialización.

La demostración comienza en el minuto 28:20 de la defensa audiovisual.

### Diferencias entre las bases de datos

| Característica | pokestock_final | pokestock_semilla |
|---|---|---|
| Propósito | Funcionamiento principal de la aplicación | Pruebas de inicialización |
| Archivo de datos | catalogo-inicial-anterior.json | catalogo-inicial.json |
| Categorías | 4 | 10 |
| Productos | 18 | 20 |
| Pedidos | 9 | 11 |
| Total de documentos | 31 | 41 |
| Demostración audiovisual | Desde 03:02 | Desde 28:20 |

### Información almacenada

Los productos incluyen información como:

- Identificadores.
- Nombres.
- Descripciones.
- Precios.
- Existencias.
- Rarezas.
- Tipos de producto.
- Categorías.
- Imágenes.

Los pedidos almacenan información relacionada con las compras realizadas y sus estados.

### Configuración de conexión

En el archivo:

`backend/.env`

Se utiliza la variable `MONGODB_URI` para indicar la base de datos correspondiente.

Para trabajar con la base principal:

```dotenv
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_final?replicaSet=rs0
```

Para utilizar la base de pruebas de inicialización:

```dotenv
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_semilla?replicaSet=rs0
```

Si el backend estaba ejecutándose antes de modificar esta configuración, debe reiniciarse.

### Consideraciones importantes

Las operaciones de creación, modificación y eliminación realizadas desde la aplicación pueden modificar los registros existentes.

Antes de ejecutar pruebas que alteren información importante, se recomienda realizar un respaldo.

Los conteos documentados representan los datos utilizados durante las verificaciones y demostraciones del proyecto.

La cantidad de documentos almacenados en MongoDB puede cambiar conforme se utilice la aplicación.

---

## 7. Datos iniciales y semilla

El proyecto incluye un mecanismo de inicialización de datos mediante un script desarrollado con JavaScript y Mongoose.

### Archivos utilizados

Los archivos relacionados con la inicialización se encuentran en:

`backend/datos/`

Los principales son:

- `semilla.js`
- `catalogo-inicial.json`
- `catalogo-inicial-anterior.json`
- `catalogo-preparado.json`

### Catálogo utilizado por la aplicación principal

El archivo:

`backend/datos/catalogo-inicial-anterior.json`

contiene los datos iniciales correspondientes al catálogo utilizado en `pokestock_final`.

| Colección | Registros |
|---|---:|
| Categorías | 4 |
| Productos | 18 |
| Pedidos | 9 |
| **Total** | **31** |

Aunque el archivo conserva la palabra `anterior` en su nombre, corresponde al catálogo utilizado durante la demostración funcional inicial de la aplicación.

### Catálogo utilizado para la semilla

El archivo:

`backend/datos/catalogo-inicial.json`

contiene los datos utilizados durante la prueba final de inicialización.

| Colección | Registros |
|---|---:|
| Categorías | 10 |
| Productos | 20 |
| Pedidos | 11 |
| **Total** | **41** |

Este archivo se utilizó junto con `semilla.js` para insertar los registros en la base de datos independiente `pokestock_semilla`.

### Objetivo de la semilla

La semilla permite inicializar las colecciones de MongoDB utilizando los datos almacenados en el archivo JSON.

La implementación está diseñada para evitar la eliminación o sustitución de registros existentes.

### Funcionamiento de la semilla

El script realiza las siguientes operaciones:

1. Comprueba que se haya proporcionado el argumento de confirmación.
2. Establece la conexión con MongoDB.
3. Verifica la base de datos utilizada.
4. Consulta las colecciones existentes.
5. Comprueba si contienen registros.
6. Si existen registros, informa el estado actual y termina sin modificarlos.
7. Si las tres colecciones están vacías, lee los datos del archivo JSON.
8. Valida los documentos utilizando los modelos Mongoose.
9. Inicia una transacción de MongoDB.
10. Intenta insertar los documentos iniciales.
11. Finaliza la transacción y cierra la conexión.

### Protección de los registros existentes

La semilla está diseñada para evitar operaciones destructivas sobre bases de datos que ya contienen información.

Si encuentra registros existentes en cualquiera de las colecciones, no realiza la carga inicial.

Esto permite proteger la información previamente almacenada.

### Ejecutar la semilla

Antes de ejecutar el script, debe comprobarse que `backend/.env` apunta a la base de datos que se desea inicializar.

Para reproducir el escenario de pruebas documentado, utilizar:

```dotenv
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_semilla?replicaSet=rs0
```

Desde la carpeta backend:

```powershell
node datos/semilla.js --confirmar-semilla
```

### Verificar la sintaxis

Antes de ejecutar el script, se puede comprobar su sintaxis mediante:

```powershell
node --check .\datos\semilla.js
```

### Prueba sobre una base de datos con registros existentes

Durante una etapa anterior se ejecutó la semilla utilizando `pokestock_final`.

En ese momento, la base contenía:

- 4 categorías.
- 18 productos.
- 9 pedidos.

El script detectó los registros existentes y terminó sin modificarlos.

Esta prueba permitió comprobar el mecanismo de protección de datos.

### Prueba final sobre una base de datos independiente

Como parte de las verificaciones finales, se realizó una prueba de inicialización utilizando una base de datos independiente denominada:

`pokestock_semilla`

El objetivo fue comprobar la inserción de los datos contenidos en `catalogo-inicial.json` sin comprometer los registros originales de `pokestock_final`.

### Resultados de la prueba

La ejecución permitió insertar los siguientes documentos:

| Colección | Documentos insertados |
|---|---:|
| Categorías | 10 |
| Productos | 20 |
| Pedidos | 11 |
| **Total** | **41** |

Los registros se verificaron mediante MongoDB Compass.

### Importancia de la prueba

Esta verificación permitió:

- Comprobar la inicialización de las colecciones.
- Verificar la inserción de categorías.
- Verificar la inserción de productos.
- Verificar la inserción de pedidos.
- Comprobar los resultados mediante MongoDB Compass.
- Realizar pruebas sin modificar directamente los registros originales.

### Evidencia audiovisual

La ejecución y verificación de la semilla se presentan en la defensa final del proyecto.

**Marca de tiempo:** 00:28:20.

**Enlace directo a la demostración:**

https://www.youtube.com/watch?v=NHXmTrEKVfg&t=1700s

### Consideraciones de seguridad

Los archivos JSON pueden contener información relacionada con pedidos.

Antes de publicarlos en un repositorio público, deben revisarse los nombres, números de contacto y otros datos personales para garantizar que sean datos de prueba o información anonimizada.

Los archivos JSON representan copias de los datos en el momento de su preparación y no se actualizan automáticamente cuando se realizan nuevas operaciones.

---

## 8. API REST

La API utiliza como dirección base:

`http://localhost:3001/api`

### Productos

| Método | Ruta | Descripción |
|---|---|---|
| GET | /productos | Listar productos |
| GET | /productos/:id | Consultar producto |
| GET | /productos?categoria=ID | Filtrar por categoría |
| GET | /productos/estadisticas | Consultar estadísticas |
| POST | /productos | Crear producto |
| PUT | /productos/:id | Actualizar producto |
| DELETE | /productos/:id | Eliminar producto |

### Categorías

| Método | Ruta | Descripción |
|---|---|---|
| GET | /categorias | Listar categorías |
| GET | /categorias/:id | Consultar categoría |
| POST | /categorias | Crear categoría |
| PUT | /categorias/:id | Actualizar categoría |
| DELETE | /categorias/:id | Eliminar categoría |

### Pedidos

| Método | Ruta | Descripción |
|---|---|---|
| GET | /pedidos | Listar pedidos |
| GET | /pedidos/:id | Consultar pedido |
| POST | /pedidos | Crear pedido |
| PATCH | /pedidos/:id/estado | Actualizar estado |
| DELETE | /pedidos/:id | Eliminar pedido según las reglas del backend |

### Estados de los pedidos

El modelo Mongoose admite los siguientes valores:

- Pendiente.
- Confirmado.
- Preparando.
- Enviado.
- Entregado.
- Cancelado.

El valor `Pagado` no forma parte de los estados documentados del modelo.

Cualquier modificación de los estados disponibles requiere revisar las validaciones del backend y los componentes del frontend para mantener la compatibilidad.

### Códigos HTTP

La API utiliza códigos de respuesta como:

- `200`: operación correcta.
- `201`: recurso creado.
- `204`: operación correcta sin contenido.
- `400`: solicitud inválida.
- `404`: recurso no encontrado.
- `500`: error interno del servidor.

Algunas operaciones de pedidos pueden utilizar otros códigos para representar conflictos con las reglas de negocio.

---

## 9. Control del inventario y transacciones

PokéStock administra el inventario desde el backend.

### Creación de pedidos

Cuando se registra una compra:

1. Angular envía la información del pedido.
2. Express recibe la solicitud.
3. El controlador valida los datos.
4. Mongoose consulta los productos.
5. Se verifica la disponibilidad.
6. Se descuentan las existencias.
7. Se registra el pedido.
8. El backend devuelve una respuesta al frontend.

### Cancelación de pedidos

Cuando corresponde cancelar un pedido:

1. Se solicita el cambio de estado.
2. El backend verifica las condiciones.
3. Se ejecuta la operación correspondiente.
4. Se restauran las existencias cuando procede.
5. Se actualiza el pedido.
6. La aplicación refleja los cambios.

Las operaciones relacionadas con el inventario utilizan transacciones de MongoDB para proteger la consistencia de los datos.

### Importancia de las transacciones

Las transacciones permiten agrupar operaciones relacionadas.

Por ejemplo, al registrar una compra, la actualización de existencias y la creación del pedido deben mantenerse consistentes.

Si una operación falla, la transacción permite evitar que se guarden cambios parciales.

Esto ayuda a prevenir situaciones en las que se descuenten productos sin registrar correctamente el pedido.

---

## 10. Pruebas del proyecto

El proyecto contempla pruebas del frontend, backend y base de datos.

### Compilación del frontend

Desde la carpeta frontend:

```powershell
npm run build
```

### Pruebas automatizadas

```powershell
npm test -- --watch=false
```

### Pruebas de la API

El archivo:

`backend/peticiones.http`

contiene solicitudes HTTP para comprobar los endpoints del backend.

Puede utilizarse con la extensión REST Client de Visual Studio Code.

### Pruebas funcionales

Se realizaron verificaciones relacionadas con:

- Listar productos.
- Filtrar productos.
- Consultar detalles.
- Crear productos.
- Editar productos.
- Eliminar productos.
- Crear categorías.
- Editar categorías.
- Eliminar categorías.
- Registrar pedidos.
- Cancelar pedidos.
- Verificar descuentos de inventario.
- Verificar restauración de existencias.
- Consultar estadísticas.

### Pruebas de errores

Se contemplan casos para comprobar:

- Solicitudes con información inválida.
- Productos inexistentes.
- Categorías inexistentes.
- Pedidos inexistentes.
- Rutas desconocidas.
- Validaciones de formularios.

### Verificación mediante MongoDB Compass

Durante las pruebas se utiliza MongoDB Compass para observar los registros almacenados.

Se comprueba el estado de las colecciones antes y después de las operaciones.

Esto permite verificar que las solicitudes realizadas desde Angular producen cambios en MongoDB.

### Pruebas sobre pokestock_final

Durante la demostración funcional se utilizó la base de datos:

`pokestock_final`

Esta base corresponde al catálogo almacenado originalmente en:

`catalogo-inicial-anterior.json`

Los datos iniciales utilizados fueron:

- 4 categorías.
- 18 productos.
- 9 pedidos.

La demostración incluye navegación funcional, operaciones CRUD y revisión de registros mediante MongoDB Compass.

**Evidencia audiovisual:** desde 00:03:02.

### Pruebas sobre pokestock_semilla

Para comprobar el funcionamiento del script de inicialización se utilizó:

`pokestock_semilla`

El archivo de origen fue:

`catalogo-inicial.json`

Los resultados registrados fueron:

- 10 categorías.
- 20 productos.
- 11 pedidos.

Total: 41 documentos.

La prueba permitió comprobar la inserción de los datos y su visualización mediante MongoDB Compass.

**Evidencia audiovisual:** desde 00:28:20.

### Estado de las pruebas

Durante el desarrollo se realizaron verificaciones de compilación, funcionamiento de la API y operaciones de compra y cancelación.

También se reportaron seis pruebas automatizadas ejecutadas satisfactoriamente durante etapas anteriores del desarrollo.

Adicionalmente, la defensa audiovisual documenta pruebas funcionales y de comunicación entre los componentes del sistema.

La ejecución de `semilla.js` sobre `pokestock_semilla` permitió comprobar la inserción del catálogo de 41 documentos.

### Precauciones durante las pruebas

Las operaciones de administración y pedidos pueden modificar la información almacenada.

Antes de ejecutar pruebas de escritura, se recomienda:

1. Realizar un respaldo.
2. Identificar los registros que se utilizarán.
3. Evitar modificar información que deba conservarse.
4. Verificar los resultados en MongoDB Compass.

---

## 11. Prueba de instalación desde una copia limpia

La rúbrica establece que el proyecto debe poder instalarse desde una copia nueva del repositorio.

Para esta comprobación se debe:

1. Clonar el repositorio en una carpeta diferente.
2. Instalar las dependencias del backend.
3. Configurar las variables de entorno.
4. Verificar MongoDB y el replica set.
5. Instalar las dependencias del frontend.
6. Preparar los datos iniciales cuando corresponda.
7. Iniciar el backend.
8. Iniciar Angular.
9. Comprobar la comunicación con la API.
10. Verificar las funcionalidades principales.

### Preparación de los datos

El archivo utilizado por la semilla es:

`backend/datos/catalogo-inicial.json`

Contiene:

- 10 categorías.
- 20 productos.
- 11 pedidos.

Para reproducir la prueba de inicialización, configurar la conexión a:

`pokestock_semilla`

Desde backend, ejecutar:

```powershell
node datos/semilla.js --confirmar-semilla
```

La semilla está diseñada para cargar los datos iniciales cuando las colecciones están vacías.

Si encuentra registros existentes, termina sin modificarlos.

### Estado de la comprobación

Se realizaron pruebas de inicialización utilizando el script `semilla.js`.

Las verificaciones contemplaron:

1. Ejecución sobre una base de datos con registros existentes.
2. Protección de los documentos almacenados.
3. Ejecución sobre la base de datos independiente `pokestock_semilla`.
4. Comprobación de los registros insertados mediante MongoDB Compass.

La prueba de inicialización sobre `pokestock_semilla` permitió comprobar la inserción de 10 categorías, 20 productos y 11 pedidos.

Estos resultados respaldan el funcionamiento del proceso de carga inicial.

La instalación completa desde una copia limpia del repositorio constituye una comprobación adicional y no debe confundirse con la prueba independiente de la semilla.

---

## 12. Estructura del proyecto

La siguiente estructura representa los principales archivos y directorios del proyecto.

Se omiten las dependencias instaladas y los archivos generados automáticamente para facilitar su lectura.

```text
PokeStock/
|
|-- .gitignore
|-- README.md
|
|-- backend/
|   |-- config/
|   |   `-- db.js
|   |
|   |-- controllers/
|   |   |-- categoriaController.js
|   |   |-- pedidoController.js
|   |   `-- productoController.js
|   |
|   |-- datos/
|   |   |-- catalogo-inicial.json
|   |   |-- catalogo-inicial-anterior.json
|   |   |-- catalogo-preparado.json
|   |   `-- semilla.js
|   |
|   |-- middleware/
|   |   `-- errorHandler.js
|   |
|   |-- models/
|   |   |-- Categoria.js
|   |   |-- Pedido.js
|   |   `-- Producto.js
|   |
|   |-- routes/
|   |   |-- categoriaRoutes.js
|   |   |-- pedidoRoutes.js
|   |   `-- productoRoutes.js
|   |
|   |-- app.js
|   |-- server.js
|   |-- peticiones.http
|   |-- .env.ejemplo
|   |-- respaldo_pokestock_semilla.json
|   |-- package.json
|   `-- package-lock.json
|
|-- bocetos/
|   `-- Recursos visuales y prototipos del proyecto
|
|-- datos/
|   `-- semilla.js
|
|-- docs/
|   |-- Manual_de_usuario_Pokestock.pdf
|   |-- arquitectura.png
|   `-- modelo-datos.md

|
|-- frontend/
|   |-- public/
|   |   |-- favicon.ico
|   |   |-- logopokestock.png
|   |   `-- images/
|   |       `-- productos/
|   |
|   |-- src/
|   |   |-- app/
|   |   |   |-- components/
|   |   |   |-- models/
|   |   |   |-- pipes/
|   |   |   |-- services/
|   |   |   |-- app.config.ts
|   |   |   |-- app.routes.ts
|   |   |   |-- app.ts
|   |   |   |-- app.html
|   |   |   `-- app.css
|   |   |
|   |   |-- environments/
|   |   |   `-- environment.ts
|   |   |
|   |   |-- index.html
|   |   |-- main.ts
|   |   `-- styles.css
|   |
|   |-- angular.json
|   |-- package.json
|   |-- package-lock.json
|   |-- tsconfig.json
|   |-- tsconfig.app.json
|   `-- tsconfig.spec.json
|
`-- prototipo-ts/
    |-- package.json
    |-- package-lock.json
    `-- tsconfig.json
```

### Organización del frontend

La carpeta `frontend` contiene la aplicación desarrollada con Angular.

Sus principales directorios son:

**Components**

Contiene los componentes utilizados para construir las interfaces y funcionalidades de la aplicación.

**Models**

Contiene las interfaces y estructuras utilizadas para representar los datos del sistema.

**Pipes**

Contiene transformaciones utilizadas para presentar información en la interfaz.

**Services**

Contiene los servicios encargados de administrar información y comunicarse con el backend.

**Environments**

Contiene la configuración del entorno, incluida la dirección base de la API.

**Public**

Contiene recursos estáticos como imágenes y elementos gráficos utilizados por la aplicación.

### Organización del backend

La carpeta `backend` contiene la API REST y las reglas de negocio.

**Config**

Contiene la configuración de conexión con MongoDB.

**Controllers**

Contiene las funciones encargadas de procesar las solicitudes y ejecutar las operaciones correspondientes.

**Models**

Contiene los esquemas Mongoose que definen la estructura y validaciones de los documentos.

**Routes**

Contiene las rutas HTTP que conectan las solicitudes con los controladores.

**Middleware**

Contiene funciones utilizadas durante el procesamiento de solicitudes y el manejo de errores.

**Datos**

Contiene los archivos relacionados con la inicialización de registros.

### Bocetos

La carpeta `bocetos` conserva recursos visuales y diseños elaborados durante la planificación del proyecto.

### Documentación

La carpeta `docs` contiene documentación técnica y recursos gráficos.

### Prototipo inicial

La carpeta `prototipo-ts` conserva parte del trabajo realizado durante las etapas iniciales del proyecto.

La implementación final utiliza Angular, Express, Mongoose y MongoDB.

---

## 13. Video de presentación y defensa

Como parte de la entrega final del curso ECN-24 - Desarrollo Web en Entorno Servidor, se realizó una defensa audiovisual del proyecto PokéStock.

La grabación presenta el funcionamiento de la aplicación, las operaciones administrativas, la arquitectura del sistema, la organización del código fuente y las pruebas de comunicación entre Angular, Express y MongoDB.

También incluye la demostración del script de inicialización `semilla.js` y la revisión de las operaciones de la API REST.

### Información de la grabación

**Título:** Nelson Rojas Arrieta Revision de proyecto final

**Autor:** Nelson Gerardo Rojas Arrieta

**Universidad:** Universidad Central

**Curso:** ECN-24 - Desarrollo Web en Entorno Servidor

**Proyecto:** PokéStock

**Plataforma:** YouTube

**Duración total:** 44 minutos y 19 segundos.

**Fecha de entrega:** 27 de diciembre de 2026

**Enlace:** https://www.youtube.com/watch?v=NHXmTrEKVfg

### Índice de contenidos del video

Las siguientes marcas de tiempo indican el inicio de cada tema dentro de la grabación.

| Inicio | Sección | Contenido |
|---|---|---|
| 00:00:00 | Introducción | Presentación del proyecto PokéStock. |
| 00:03:02 | Navegación funcional | Demostración de las funcionalidades, operaciones CRUD y verificación mediante MongoDB Compass. |
| 00:20:33 | Frontend | Explicación de la estructura de carpetas de Angular y sus funciones principales. |
| 00:24:20 | Backend | Explicación de la estructura de carpetas y las funciones principales del servidor. |
| 00:28:20 | Semilla | Pruebas de `semilla.js` utilizando `pokestock_semilla`, con 10 categorías, 20 productos y 11 pedidos. |
| 00:32:25 | Recorrido completo | Explicación del flujo de información desde Angular hasta MongoDB y viceversa, incluyendo revisión del código y la base de datos. |
| 00:36:22 | Pruebas de API | Demostración de las solicitudes y respuestas de la API REST. |
| 00:39:56 | Cierre | Conclusiones y finalización de la presentación. |

### Parte A. Introducción

**Inicio:** 00:00:00

Se presenta el proyecto PokéStock, su propósito y las necesidades que busca resolver.

La introducción permite contextualizar el desarrollo de una aplicación orientada a la administración y comercialización de productos Pokémon TCG.

### Parte B. Navegación funcional y operaciones CRUD

**Inicio:** 00:03:02

Durante esta sección se realiza un recorrido por las funcionalidades principales de PokéStock.

Se muestran las operaciones de administración y la interacción de la aplicación con MongoDB Compass.

La demostración utiliza la base de datos principal:

`pokestock_final`

Los datos iniciales de esta base corresponden al archivo:

`catalogo-inicial-anterior.json`

El catálogo utilizado contiene:

- 4 categorías.
- 18 productos.
- 9 pedidos.

Esta demostración permite observar el funcionamiento del sistema desde la perspectiva del usuario y comprobar los cambios realizados sobre los datos.

### Parte C. Explicación del frontend

**Inicio:** 00:20:33

Se presenta la estructura del proyecto Angular.

Se revisa la organización del código y las funciones principales que permiten la interacción con la aplicación.

La explicación incluye la relación entre los componentes, servicios y elementos utilizados para construir la interfaz.

### Parte D. Explicación del backend

**Inicio:** 00:24:20

Se presenta la organización del servidor desarrollado con Node.js, Express y Mongoose.

Se explican las responsabilidades principales de los archivos y componentes utilizados para procesar las solicitudes y comunicarse con MongoDB.

### Parte E. Pruebas del script de inicialización

**Inicio:** 00:28:20

Se presenta la ejecución del script:

`backend/datos/semilla.js`

La demostración utiliza una base de datos independiente denominada:

`pokestock_semilla`

El archivo de datos utilizado es:

`backend/datos/catalogo-inicial.json`

Los resultados registrados son:

| Colección | Cantidad |
|---|---:|
| Categorías | 10 |
| Productos | 20 |
| Pedidos | 11 |
| **Total** | **41** |

La prueba permite documentar el funcionamiento de la carga inicial y verificar los registros mediante MongoDB Compass.

Esta demostración se realiza sobre una base de datos independiente para evitar modificar los registros utilizados durante la navegación funcional inicial.

### Parte F. Recorrido completo de una operación

**Inicio:** 00:32:25

Se explica el recorrido de la información entre las diferentes capas del sistema.

El flujo general corresponde a:

Angular → HttpClient → Express → Mongoose → MongoDB

También se revisa el recorrido de las respuestas desde la base de datos hasta la interfaz.

Esta explicación permite relacionar los componentes del frontend con los controladores, modelos y operaciones del backend.

### Parte G. Pruebas de la API REST

**Inicio:** 00:36:22

Se presentan las pruebas de comunicación con la API.

Esta sección complementa la demostración funcional y permite observar el procesamiento de solicitudes desde el servidor.

Se revisan las respuestas obtenidas durante las pruebas de los endpoints.

### Parte H. Cierre y conclusiones

**Inicio:** 00:39:56

Se presenta el cierre de la defensa.

Esta sección concluye la revisión del proyecto y permite resumir los aspectos principales de su desarrollo.

### Duración total

La grabación tiene una duración de:

**44 minutos y 19 segundos.**

Las marcas de tiempo anteriores corresponden al inicio de cada sección y no representan la duración individual de los temas.

### Enlace al video

**Título:** Nelson Rojas Arrieta Revision de proyecto final

**Plataforma:** YouTube

**Estado:** Publicado

**Enlace:** [Ver defensa final de PokéStock](https://www.youtube.com/watch?v=NHXmTrEKVfg)

---

## 14. Manual de usuario

El proyecto contempla como entregable un manual dirigido a los usuarios de PokéStock.

Archivo previsto:

`docs/Manual_de_usuario_Pokestock.pdf`

El manual debe incluir:

- Portada.
- Índice.
- Introducción.
- Requisitos de uso.
- Navegación.
- Catálogo.
- Carrito.
- Administración.
- Pedidos.
- Capturas reales.
- Explicaciones de las operaciones principales.

El manual se entregará en formato PDF conforme a los requisitos del curso.

### Alcance del manual

El manual está orientado a las personas que utilizan la aplicación.

Por esta razón, se concentra en explicar las funcionalidades visibles de PokéStock y no en los detalles internos de configuración de MongoDB.

**Estado:** Archivo pendiente de incorporar a la estructura documentada del repositorio.

---

## 15. Uso de inteligencia artificial

Durante el desarrollo de PokéStock se utilizó Canva AI y Microsoft Copilot.

Su utilización incluyó:

### Interpretación de errores

Se utilizó inteligencia artificial para ayudar a interpretar mensajes de error relacionados con la aplicación.

Esto permitió comprender posibles causas de problemas y orientar su diagnóstico.

### Diseño de imágenes

Se utilizó inteligencia artificial como apoyo para el diseño y generación de recursos visuales relacionados con el proyecto.

Esto incluye el diagrama de arquitectura y recursos gráficos utilizados durante el desarrollo.

### Interpretación de resultados de pruebas

Se utilizó inteligencia artificial para apoyar la interpretación de resultados obtenidos durante las pruebas.

Esto incluyó el análisis de mensajes de consola, respuestas del servidor y resultados de verificaciones funcionales.

### Responsabilidad del autor

Las herramientas de inteligencia artificial se utilizaron como apoyo durante el desarrollo.

La implementación, revisión de resultados y defensa académica corresponden al autor.

El uso de inteligencia artificial no sustituye la ejecución real de las pruebas ni la explicación del funcionamiento del código.

**Crédito del diagrama:** Visual in this file was generated with Microsoft Copilot.

---

## 16. Seguridad

Para proteger la información del proyecto:

- No publicar archivos `.env`.
- No incluir contraseñas reales.
- No subir credenciales al repositorio.
- No incluir `node_modules`.
- No incluir `.angular`.
- No incluir `dist`.
- Realizar respaldos antes de modificar información importante.
- Evitar ejecutar scripts destructivos sobre `pokestock_final`.
- Revisar los datos personales antes de publicarlos.
- Utilizar la semilla actual para evitar sobrescribir registros existentes.

### Protección de los datos iniciales

Los archivos:

- `backend/datos/catalogo-inicial.json`
- `backend/datos/catalogo-inicial-anterior.json`
- `backend/datos/catalogo-preparado.json`

pueden contener información relacionada con pedidos.

Antes de publicarlos en GitHub, deben revisarse los registros y los datos de contacto.

Si contienen información real de clientes, esta debe eliminarse o anonimizarse antes de publicar los archivos.

### Protección de respaldos

El proyecto también contiene archivos de respaldo utilizados durante el desarrollo y las pruebas.

Entre ellos:

`backend/respaldo_pokestock_semilla.json`

Estos archivos deben revisarse antes de incorporarlos al repositorio público.

### Protección durante las pruebas

Las operaciones de administración y pedidos pueden modificar la base de datos.

Por esta razón, las demostraciones deben prepararse utilizando registros controlados y respaldos cuando corresponda.

---

## 17. Entrega final

La entrega contempla:

### Repositorio GitHub

Repositorio del proyecto:

https://github.com/nelsonrojastattoo-sys/PokeStock

Rama de trabajo:

`avance-final`

### Código fuente

Archivo ZIP con el proyecto correspondiente a la versión final del repositorio.

### Video de defensa

Grabación audiovisual de la presentación y revisión del proyecto.

**Título:** Nelson Rojas Arrieta Revision de proyecto final

**Plataforma:** YouTube

**Duración:** 44 minutos y 19 segundos.

**Enlace:** https://www.youtube.com/watch?v=NHXmTrEKVfg

### Manual de usuario

Documento PDF con instrucciones y capturas de la aplicación.

### Fecha de entrega

27 de diciembre de 2026.

---

## 18. Autoría

**Nelson Rojas Arrieta**

Universidad Central

ECN-24 - Desarrollo Web en Entorno Servidor

Proyecto académico: PokéStock

Aplicación de tienda y administración de productos Pokémon Trading Card Game.

---

## 19. Estado del proyecto

PokéStock se encuentra en la etapa de cierre y entrega final correspondiente al 27 de diciembre de 2026.

Durante el desarrollo se implementaron las funcionalidades principales de la tienda virtual y el sistema administrativo.

La aplicación integra:

- Frontend desarrollado con Angular.
- Backend desarrollado con Node.js y Express.
- Persistencia mediante MongoDB y Mongoose.
- Administración de productos y categorías.
- Gestión de pedidos.
- Control de inventario.
- Operaciones CRUD.
- Validaciones y manejo de errores.
- Script de inicialización de datos.
- Documentación técnica.

### Base de datos principal

La aplicación utiliza:

`pokestock_final`

El catálogo utilizado durante la demostración funcional inicial corresponde al archivo:

`catalogo-inicial-anterior.json`

Contiene:

- 4 categorías.
- 18 productos.
- 9 pedidos.

Total: 31 documentos.

### Base de datos de pruebas de inicialización

Durante las verificaciones finales se utilizó:

`pokestock_semilla`

La prueba se realizó utilizando:

`catalogo-inicial.json`

Contiene:

- 10 categorías.
- 20 productos.
- 11 pedidos.

Total: 41 documentos.

### Verificaciones finales

Se documentaron pruebas funcionales de la aplicación y de su comunicación con MongoDB.

También se comprobó el funcionamiento de `semilla.js` sobre una base de datos independiente denominada `pokestock_semilla`, registrando 41 documentos distribuidos entre categorías, productos y pedidos.

### Defensa audiovisual

La defensa final fue grabada y publicada en YouTube.

La grabación tiene una duración total de 44 minutos y 19 segundos.

Incluye:

- Presentación del proyecto.
- Demostración funcional.
- Explicación del frontend.
- Explicación del backend.
- Pruebas de inicialización.
- Recorrido completo entre Angular y MongoDB.
- Pruebas de API.
- Conclusiones.

**Video:** https://www.youtube.com/watch?v=NHXmTrEKVfg

### Actividades de cierre

- Actualización del README.
- Revisión de los archivos de entrega.
- Incorporación del manual de usuario.
- Actualización del repositorio GitHub.
- Preparación del archivo ZIP final.

La versión entregada corresponderá al último commit publicado en la rama `avance-final` antes del cierre de la entrega.