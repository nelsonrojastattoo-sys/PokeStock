# PokéStock

## Proyecto Final - Desarrollo Web en Entorno Servidor

**Autor:** Nelson Gerardo Rojas Arrieta  
**Universidad:** Universidad Central  
**Curso:** ECN-24 - Desarrollo Web en Entorno Servidor  
**Proyecto:** PokéStock  
**Entrega final:** 27 de diciembre de 2026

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

Mongoose permite definir los esquemas, validar los datos y realizar operaciones sobre las colecciones.

### Comunicación entre componentes

El flujo general de información es:

Angular → HttpClient → API REST Express → Mongoose → MongoDB

Las respuestas regresan desde MongoDB hacia Express y posteriormente al frontend Angular.

### Diagrama de arquitectura

![Arquitectura de PokéStock](docs/arquitectura.png)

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

Se requiere:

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

Ejemplo para la base de datos principal:

```dotenv
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_final?replicaSet=rs0
```

### Iniciar el backend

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

## 6. Bases de datos utilizadas

El proyecto distingue entre la base de datos principal y la base de datos utilizada para las pruebas académicas.

### Base de datos principal

Nombre:

`pokestock_final`

Esta base se utiliza para trabajar con el catálogo principal y los registros correspondientes.

### Base de datos de pruebas

Nombre:

`pokestock_semilla`

Esta base contiene datos preparados para demostrar el funcionamiento de la aplicación.

Permite ejecutar operaciones de prueba sin modificar la base principal.

### Configuración para las pruebas

En el archivo:

`backend/.env`

Utilizar:

```dotenv
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/pokestock_semilla?replicaSet=rs0
```

Si el backend estaba ejecutándose antes de cambiar la configuración, debe reiniciarse.

---

## 7. Datos de prueba y semilla

El proyecto incluye un script de inicialización de datos:

`backend/datos/semilla.js`

Este script está diseñado específicamente para la base de pruebas:

`pokestock_semilla`

### Ejecutar la semilla

Desde la carpeta backend:

```powershell
node datos/semilla.js --confirmar-semilla
```

### Datos cargados

La semilla incorpora:

| Colección | Registros |
|---|---:|
| Categorías | 10 |
| Productos | 20 |
| Pedidos | 10 |
| Total | 40 |

### Casos especiales incluidos

Los datos de prueba permiten demostrar:

- Productos con existencias disponibles.
- Productos sin existencias.
- Productos con precio cero.
- Diferentes categorías.
- Diferentes rarezas.
- Diferentes tipos de productos.
- Pedidos con diferentes cantidades.
- Pedidos en distintos estados.

### Identificadores de prueba

Los productos utilizan identificadores como:

- `prod-01`
- `prod-02`
- `prod-03`

Las categorías utilizan identificadores como:

- `cat-01`
- `cat-02`
- `cat-03`

Para las pruebas de pedidos, se deben consultar los identificadores existentes mediante la API.

### Advertencia importante

La ejecución de la semilla elimina y vuelve a cargar los registros de `pokestock_semilla`.

No debe utilizarse para inicializar `pokestock_final`.

La base principal y la base de pruebas deben mantenerse separadas.

---

## 8. API REST

La API utiliza como dirección base:

`http://localhost:3001/api`

### Productos

| Método | Ruta | Descripción |
|---|---|---|
| GET | /productos | Listar productos |
| GET | /productos/:id | Consultar producto |
| GET | /productos?categoria=cat-02 | Filtrar por categoría |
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

Se deben comprobar las siguientes operaciones:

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

Se incluyen casos para comprobar:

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

### Estado de las pruebas

Durante el desarrollo se realizaron verificaciones de compilación, funcionamiento de la API y operaciones de compra y cancelación.

También se reportaron seis pruebas automatizadas ejecutadas satisfactoriamente.

Estas verificaciones corresponden a etapas anteriores del desarrollo y no sustituyen la ejecución de las pruebas finales sobre la versión que será entregada.

---

## 11. Prueba de instalación desde una copia limpia

La rúbrica establece que el proyecto debe poder instalarse desde una copia nueva del repositorio.

Para esta comprobación se debe:

1. Clonar el repositorio en una carpeta diferente.
2. Instalar las dependencias del backend.
3. Configurar las variables de entorno.
4. Verificar MongoDB y el replica set.
5. Instalar las dependencias del frontend.
6. Iniciar el backend.
7. Iniciar Angular.
8. Comprobar la comunicación con la API.
9. Verificar las funcionalidades principales.

La prueba debe realizarse siguiendo las instrucciones de este README.

---

## 12. Estructura del proyecto

```text
PokeStock/
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   └── services/
│   │   └── environments/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── datos/
│   │   └── semilla.js
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   ├── peticiones.http
│   ├── .env.ejemplo
│   └── package.json
│
├── datos/
├── docs/
│   ├── arquitectura.png
│   ├── modelo-datos.md
│   └── Manual_de_usuario.pdf
│
├── prototipo-ts/
└── README.md
```

La carpeta `prototipo-ts` conserva parte del trabajo realizado durante las etapas iniciales del proyecto.

La implementación final utiliza Angular, Express, Mongoose y MongoDB.

---

## 13. Video de presentación y defensa

Como parte de la entrega final se realizará una defensa audiovisual del proyecto.

La grabación presentará el funcionamiento de PokéStock y explicará las principales decisiones técnicas utilizadas durante su desarrollo.

### Organización del video

#### Parte A. Presentación

- Presentación del autor.
- Tema del proyecto.
- Origen de la idea.
- Problema que resuelve.
- Usuarios a quienes está dirigido.
- Objetivos del sistema.

Duración mínima: 2 minutos.

#### Parte B. Arquitectura y puesta en marcha

- Arquitectura Angular, Express y MongoDB.
- Estructura del repositorio.
- Explicación de las tecnologías.
- Configuración de MongoDB.
- Ejecución de la semilla.
- Inicio del backend.
- Inicio del frontend.

Duración mínima: 5 minutos.

#### Parte C. Demostración funcional

- Navegación por la aplicación.
- Catálogo de productos.
- Búsqueda y filtros.
- Detalles de productos.
- Administración de productos.
- Administración de categorías.
- Carrito y pedidos.
- Estadísticas.
- Validaciones y errores.
- Cambios en MongoDB Compass.

Duración mínima: 8 minutos.

#### Parte D. Explicación del código fuente

Frontend:

- Rutas de Angular.
- Componentes.
- Signals y computed.
- Servicios HttpClient.
- Pipes.
- Formularios y validaciones.

Backend:

- app.js.
- Middleware.
- CORS.
- Rutas.
- Controladores.
- Modelos Mongoose.
- Manejo de errores.
- Comunicación con MongoDB.

Se explicará el recorrido completo de una operación desde la interfaz hasta la base de datos y su respuesta.

Duración mínima: 12 minutos.

#### Parte E. Pruebas de la API

- Uso de peticiones.http.
- Solicitudes correctas.
- Solicitudes inválidas.
- Códigos de respuesta.
- Comprobación de validaciones.

Duración mínima: 2 minutos.

#### Parte F. Conclusiones

- Principales dificultades.
- Soluciones implementadas.
- Aprendizajes.
- Posibles mejoras futuras.

Duración mínima: 1 minuto.

### Duración total

La defensa tendrá una duración mínima de 30 minutos.

La grabación puede organizarse en segmentos completos que posteriormente se unirán.

Se mantendrá la continuidad de cada demostración y explicación de código, conforme a las instrucciones de la rúbrica.

### Enlace al video

**Estado:** Pendiente de publicación.

El enlace a la defensa final será incorporado una vez completada la grabación.

---

## 14. Manual de usuario

El proyecto incluye como entregable un manual dirigido a los usuarios de PokéStock.

Archivo previsto:

`docs/Manual_de_usuario.pdf`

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

---

## 15. Uso de inteligencia artificial

Durante el desarrollo de PokéStock se utilizó Microsoft Copilot como herramienta de apoyo.

Su utilización incluyó:

### Interpretación de errores

Se utilizó inteligencia artificial para ayudar a interpretar mensajes de error relacionados conla aplicación.

Esto permitió comprender posibles causas de problemas y orientar su diagnóstico.

### Diseño de imágenes

Se utilizó inteligencia artificial como apoyo para el diseño y generación de recursos visuales relacionados con el proyecto.

Esto incluye el diagrama de arquitectura y recursos gráficos utilizados durante el desarrollo.

### Interpretación de resultados de pruebas

Se utilizó inteligencia artificial para apoyar la interpretación de resultados obtenidos durante las pruebas.

Esto incluyó el análisis de mensajes de consola, respuestas del servidor y resultados de verificaciones funcionales.

### Consultas técnicas

También se utilizó Microsoft Copilot como herramienta de consulta para comprender conceptos y revisar documentación técnica.

### Responsabilidad del autor

Las herramientas de inteligencia artificial se utilizaron como apoyo durante el desarrollo.

La implementación, revisión de resultados, decisiones del proyecto y defensa académica corresponden al autor.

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
- Mantener separadas las bases de datos de prueba y principal.
- Utilizar la semilla únicamente en la base destinada a pruebas.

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

Enlace a la grabación final con una duración mínima de 30 minutos.

### Manual de usuario

Documento PDF con instrucciones y capturas de la aplicación.

### Fecha de entrega

27 de diciembre de 2026.

---

## 18. Autoría

**Nelson Gerardo Rojas Arrieta**

Universidad Central

ECN-24 - Desarrollo Web en Entorno Servidor

Proyecto académico: PokéStock

Aplicación de tienda y administración de productos Pokémon Trading Card Game.

---

## 19. Estado del proyecto

PokéStock se encuentra en la etapa de preparación de la entrega final.

Las actividades de cierre incluyen:

- Revisión de documentación.
- Comprobación de pruebas finales.
- Preparación del manual de usuario.
- Grabación de la defensa.
- Actualización del repositorio.
- Preparación del ZIP de entrega.

La versión final será la correspondiente al último commit realizado antes de la fecha límite establecida.