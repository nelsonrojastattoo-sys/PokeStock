# PokéStock - Modelo de Datos MongoDB

## 1. Descripción general

PokéStock es una aplicación web para la administración y venta de productos Pokémon Trading Card Game (TCG).

El sistema está desarrollado con:

- Angular: interfaz de usuario.
- Node.js y Express: API REST.
- Mongoose: modelos y validaciones.
- MongoDB: almacenamiento de información.

La aplicación permite administrar productos, categorías, inventario y pedidos.

La base de datos principal se llama `pokestock_final`.

La base `pokestock_semilla` se utiliza exclusivamente para pruebas académicas.

## 2. Colecciones principales

MongoDB utiliza tres colecciones:

1. `categorias`
2. `productos`
3. `pedidos`

Los documentos utilizan identificadores propios de tipo String mediante el campo `id`.

MongoDB también genera automáticamente un identificador interno `_id`.

Los modelos utilizan `timestamps: true`, por lo que registran automáticamente:

- `createdAt`: fecha de creación.
- `updatedAt`: fecha de última modificación.

## 3. Colección categorias

### Descripción

Almacena las categorías o expansiones Pokémon TCG.

Una categoría puede estar relacionada con varios productos.

### Campos

| Campo | Tipo | Validación |
|---|---|---|
| id | String | Obligatorio, único |
| nombre | String | Obligatorio |
| descripcion | String | Opcional |
| fechaLanzamiento | Date | Obligatorio |
| createdAt | Date | Automático |
| updatedAt | Date | Automático |

### Ejemplo

{
  "id": "CAT001",
  "nombre": "Scarlet & Violet",
  "descripcion": "Expansión Pokémon TCG",
  "fechaLanzamiento": "2023-03-31T00:00:00.000Z"
}

### Operaciones disponibles

- Consultar categorías.
- Consultar una categoría por ID.
- Crear categorías.
- Actualizar categorías.
- Eliminar categorías sin productos asociados.

La API impide eliminar una categoría que tenga productos relacionados.

## 4. Colección productos

### Descripción

Almacena los artículos disponibles para la venta.

Incluye cartas, sobres, Elite Trainer Box y Booster Box.

### Campos

| Campo | Tipo | Validación |
|---|---|---|
| id | String | Obligatorio, único |
| nombre | String | Obligatorio |
| descripcion | String | Opcional |
| precio | Number | Obligatorio, mínimo 0 |
| stock | Number | Entero, mínimo 0 |
| rareza | String | Enum |
| tipoProducto | String | Enum |
| categoriaId | String | Obligatorio |
| imagen | String | Opcional |
| createdAt | Date | Automático |
| updatedAt | Date | Automático |

### Valores permitidos de rareza

- Comun
- Infrecuente
- Rara
- UltraRara
- Secreta

### Tipos de producto

- Carta
- Sobre
- ETB
- BoosterBox

### Ejemplo

{
  "id": "PROD001",
  "nombre": "Charizard ex",
  "descripcion": "Carta Pokémon TCG",
  "precio": 18000,
  "stock": 7,
  "rareza": "UltraRara",
  "tipoProducto": "Carta",
  "categoriaId": "CAT001",
  "imagen": ""
}

### Operaciones disponibles

- Listar productos.
- Consultar por ID.
- Crear productos.
- Actualizar productos.
- Eliminar productos.
- Filtrar por categoría.
- Consultar estadísticas del inventario.

## 5. Colección pedidos

### Descripción

Almacena los pedidos realizados por los clientes.

Cada pedido contiene información del cliente y una lista de productos con cantidades y precios.

### Campos principales

| Campo | Tipo | Validación |
|---|---|---|
| id | String | Obligatorio, único |
| codigoPedido | String | Opcional |
| cliente | String | Obligatorio |
| whatsapp | String | Opcional |
| fecha | String | Obligatorio |
| productos | Array | Al menos un producto |
| total | Number | Mínimo 0 |
| estado | String | Enum |
| observaciones | String | Opcional |
| createdAt | Date | Automático |
| updatedAt | Date | Automático |

### Detalle de cada producto del pedido

| Campo | Tipo | Validación |
|---|---|---|
| productoId | String | Obligatorio |
| nombre | String | Obligatorio |
| precio | Number | Mínimo 0 |
| cantidad | Number | Entero, mínimo 1 |
| subtotal | Number | Mínimo 0 |

### Estados permitidos

- Pendiente
- Confirmado
- Preparando
- Enviado
- Entregado
- Cancelado

### Ejemplo

{
  "id": "PED001",
  "codigoPedido": "Pedido-00001AAA",
  "cliente": "Cliente de ejemplo",
  "whatsapp": "88888888",
  "fecha": "2026-12-21",
  "productos": [
    {
      "productoId": "PROD001",
      "nombre": "Charizard ex",
      "precio": 18000,
      "cantidad": 2,
      "subtotal": 36000
    }
  ],
  "total": 36000,
  "estado": "Pendiente",
  "observaciones": "Pedido de ejemplo"
}

## 6. Relaciones entre entidades

### 6.1 Categoría y producto

Relación: uno a muchos (1:N).

Una categoría puede contener varios productos.

Cada producto pertenece a una categoría.

Implementación:

El campo `categoriaId` del producto almacena el identificador `id` de la categoría.

Tipo de relación: referencia lógica mediante String.

Justificación:

Evita duplicar los datos de las categorías y permite que varios productos compartan la misma información.

### 6.2 Pedido y producto

Relación: muchos a muchos (N:M).

Un pedido puede contener varios productos.

Un producto puede aparecer en diferentes pedidos.

Implementación:

Cada pedido contiene un arreglo `productos` con documentos embebidos.

Cada detalle almacena:

- Identificador del producto.
- Nombre.
- Precio.
- Cantidad.
- Subtotal.

Tipo de relación: documentos embebidos con referencia lógica al producto original.

Justificación:

Permite conservar los datos comerciales del producto en el momento de registrar el pedido.

Si posteriormente cambia el precio o el nombre del producto en el catálogo, el detalle histórico del pedido conserva los valores registrados.

Además, facilita consultar pedidos sin recuperar individualmente cada producto.

### 6.3 Integridad referencial

MongoDB no aplica automáticamente claves foráneas entre estos identificadores String.

La integridad se controla mediante la lógica de la API.

Por ejemplo, el controlador de categorías impide eliminar categorías que tengan productos asociados.

## 7. Control transaccional del inventario

El inventario se administra desde el backend.

Angular no debe descontar existencias directamente al registrar pedidos.

### Creación de pedidos

1. Angular envía la solicitud a Express.
2. El controlador consulta los productos en MongoDB.
3. Comprueba que existan unidades suficientes.
4. Calcula los importes utilizando los precios almacenados.
5. Descuenta las cantidades correspondientes.
6. Registra el pedido.
7. Confirma la transacción.

Si ocurre un error, la transacción se revierte.

### Cancelación de pedidos

Cuando se cancela un pedido pendiente:

1. Se comprueba su estado.
2. Se restauran las existencias.
3. Se actualiza el pedido a Cancelado.
4. Se confirma la transacción.

El sistema evita restaurar dos veces el inventario de un mismo pedido cancelado.

### Configuración de MongoDB

MongoDB funciona mediante un replica set de un nodo:

`rs0`

Esto permite utilizar transacciones de Mongoose.

## 8. Validaciones

Los esquemas Mongoose incluyen:

- Campos obligatorios.
- Identificadores únicos.
- Enumeraciones.
- Valores numéricos mínimos.
- Validación de números enteros.
- Eliminación de espacios innecesarios mediante trim.
- Fechas automáticas de creación y modificación.

La API utiliza códigos HTTP para comunicar resultados:

- 200: operación correcta.
- 201: registro creado.
- 204: operación completada sin contenido.
- 400: datos incorrectos.
- 404: recurso inexistente.
- 500: error interno.

Los errores se gestionan mediante un middleware centralizado.

## 9. Script de semilla

Archivo:

`backend/datos/semilla.js`

La semilla utiliza exclusivamente la base:

`pokestock_semilla`

No modifica la base principal `pokestock_final`.

### Datos generados

| Colección | Documentos |
|---|---:|
| categorias | 10 |
| productos | 20 |
| pedidos | 10 |
| Total | 40 |

### Casos límite

- Productos sin existencias.
- Producto con precio cero.
- Diferentes rarezas.
- Diferentes tipos de producto.
- Diferentes estados de pedidos.
- Pedidos con distintas cantidades.

### Ejecución

Desde la carpeta `backend`:

node datos/semilla.js --confirmar-semilla

El script elimina y vuelve a insertar los documentos de las tres colecciones de la base de pruebas.

La operación se realiza mediante una transacción.

No debe utilizarse para reemplazar los datos de producción.

## 10. Integración con Angular

Angular consume la API REST mediante servicios inyectables y HttpClient.

La dirección base se configura en:

`frontend/src/environments/environment.ts`

Los servicios principales son:

- ProductoService
- CategoriaService
- PedidoService
- CarritoService

Las operaciones HTTP se realizan contra Express, que utiliza Mongoose para consultar y modificar MongoDB.

JSON Server ya no es la fuente de datos utilizada por estos servicios.

## 11. Estadísticas

La API incluye:

GET /api/productos/estadisticas

Esta ruta utiliza agregación de MongoDB mediante `$group`.

Permite consultar:

- Cantidad total de productos.
- Unidades disponibles.
- Valor total del inventario.
- Estadísticas agrupadas por categoría.

También permite filtrar productos:

GET /api/productos?categoria=CAT002

## 12. Conclusión

PokéStock utiliza una arquitectura de tres capas:

1. Angular para la interfaz.
2. Express y Mongoose para la lógica y las validaciones.
3. MongoDB para la persistencia.

Las relaciones entre categorías, productos y pedidos combinan referencias lógicas y documentos embebidos.

El uso de transacciones permite registrar pedidos y modificar inventario de manera coordinada.

El modelo está implementado y conectado con la aplicación Angular.