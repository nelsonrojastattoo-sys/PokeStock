# PokeStock - Modelo de Datos MongoDB

## 1. Descripción general

PokeStock es una aplicación web para la administración y venta de productos Pokémon Trading Card Game (TCG).

El sistema permite gestionar productos, organizar categorías y registrar pedidos de clientes.

Para el almacenamiento de información se propone utilizar MongoDB, una base de datos NoSQL orientada a documentos.

El modelo conserva las tres entidades principales desarrolladas durante el Avance 1:

- Producto
- Categoría
- Pedido

La base de datos se llama `pokestock`.

## 2. Colecciones

La base de datos está organizada en tres colecciones:

1. `categorias`
2. `productos`
3. `pedidos`

Estas colecciones representan las principales entidades del sistema.

Los identificadores utilizados en los ejemplos son cadenas de texto para conservar la compatibilidad con los modelos TypeScript existentes.

MongoDB también genera automáticamente su identificador interno `_id` para cada documento.

## 3. Colección categorias

### Descripción

Almacena las categorías o expansiones utilizadas para organizar los productos Pokémon TCG.

Una categoría puede estar relacionada con varios productos.

### Campos

| Campo | Tipo | Descripción |
|---|---|---|
| id | String | Identificador único de la categoría |
| nombre | String | Nombre de la categoría |
| descripcion | String | Descripción opcional |
| fechaLanzamiento | Date | Fecha de lanzamiento |

### Documento JSON de ejemplo

```json
{
  "id": "CAT001",
  "nombre": "Scarlet & Violet",
  "descripcion": "Expansión de Pokémon Trading Card Game",
  "fechaLanzamiento": "2023-03-31T00:00:00.000Z"
}
```

La fecha se representa mediante una cadena ISO 8601 en el ejemplo JSON. En MongoDB se almacena como tipo Date.

## 4. Colección productos

### Descripción

Almacena los artículos disponibles para la venta en PokeStock.

Incluye cartas individuales, sobres, Elite Trainer Box y Booster Box.

### Campos

| Campo | Tipo | Descripción |
|---|---|---|
| id | String | Identificador único |
| nombre | String | Nombre del producto |
| descripcion | String | Descripción opcional |
| precio | Number | Precio en colones costarricenses |
| stock | Number | Cantidad disponible |
| rareza | String | Rareza del producto |
| tipoProducto | String | Tipo de producto |
| categoriaId | String | Referencia a una categoría |

### Documento JSON de ejemplo

```json
{
  "id": "PROD001",
  "nombre": "Charizard ex",
  "descripcion": "Carta Pokémon TCG Charizard ex",
  "precio": 18000,
  "stock": 7,
  "rareza": "UltraRara",
  "tipoProducto": "Carta",
  "categoriaId": "CAT001"
}
```

El campo `categoriaId` relaciona el producto con un documento de la colección `categorias`.

## 5. Colección pedidos

### Descripción

Almacena los pedidos realizados por los clientes.

Cada pedido contiene información del cliente, los productos solicitados, el importe total y su estado.

### Campos

| Campo | Tipo | Descripción |
|---|---|---|
| id | String | Identificador único |
| cliente | String | Nombre del cliente |
| productos | Array de String | Identificadores de productos |
| total | Number | Importe total del pedido |
| estado | String | Estado actual |
| observaciones | String | Comentarios opcionales |

### Estados permitidos

- Pendiente
- Confirmado
- Preparando
- Enviado
- Entregado
- Cancelado

### Documento JSON de ejemplo

```json
{
  "id": "PED001",
  "cliente": "Cliente de ejemplo",
  "productos": [
    "PROD001"
  ],
  "total": 18000,
  "estado": "Pendiente",
  "observaciones": "Pedido de prueba"
}
```

El arreglo `productos` contiene referencias a los identificadores de los artículos registrados en la colección `productos`.

## 6. Relaciones entre colecciones

### 6.1 Categoría y Producto

**Relación:** Uno a muchos (1:N).

Una categoría puede contener varios productos, pero cada producto pertenece a una sola categoría.

**Tipo de relación:** Por referencia.

**Implementación:** El campo `categoriaId` del producto almacena el identificador `id` de la categoría.

**Justificación:** Se utiliza una referencia para evitar duplicar la información de las categorías y permitir que varios productos compartan una misma categoría.

### 6.2 Pedido y Producto

**Relación:** Muchos a muchos (N:M).

Un pedido puede contener varios productos y un mismo producto puede aparecer en diferentes pedidos.

**Tipo de relación:** Por referencia.

**Implementación:** El arreglo `productos` del pedido contiene los identificadores `id` de los productos relacionados.

**Justificación:** Se utilizan referencias para reutilizar los productos del catálogo sin duplicar sus documentos completos dentro de cada pedido.

### 6.3 Datos embebidos

En el modelo actual no se utilizan documentos completos de otras colecciones embebidos dentro de productos o pedidos.

El arreglo `productos` contiene identificadores y no documentos completos de productos.

Esta decisión permite conservar la estructura de las interfaces TypeScript existentes.

Para una versión posterior del sistema podría incorporarse un detalle de pedido con cantidades y precios históricos.

## 7. Integridad de los datos

Se establecen las siguientes reglas:

1. Cada documento debe tener un identificador `id` único dentro de su colección.
2. El precio de un producto no puede ser negativo.
3. El stock de un producto no puede ser negativo.
4. Cada producto debe hacer referencia a una categoría existente.
5. Los identificadores incluidos en un pedido deben corresponder a productos existentes.
6. El total de un pedido no puede ser negativo.
7. El estado del pedido debe corresponder a uno de los valores permitidos.

Estas reglas representan las validaciones previstas para el modelo.

Su aplicación automática mediante esquemas de Mongoose corresponde a una etapa posterior del proyecto.

## 8. Script de inicialización

El archivo `datos/semilla.js` permite inicializar la base de datos MongoDB `pokestock`.

El script realiza las siguientes operaciones:

1. Selecciona la base de datos `pokestock`.
2. Crea las colecciones `categorias`, `productos` y `pedidos`.
3. Elimina los documentos existentes en esas tres colecciones.
4. Inserta cinco categorías.
5. Inserta cinco productos.
6. Inserta cinco pedidos.
7. Mantiene referencias coherentes entre las colecciones.
8. Muestra las cantidades de documentos insertados.

### Ejecución del script

Desde la carpeta principal del proyecto, ejecutar:

```bash
mongosh "mongodb://127.0.0.1:27017" datos/semilla.js
```

### Validación realizada

El script fue ejecutado y probado durante el Avance 2.

Se verificó la existencia de 15 documentos en MongoDB Compass, distribuidos en tres colecciones:

| Colección | Documentos |
|---|---:|
| categorias | 5 |
| productos | 5 |
| pedidos | 5 |
| **Total** | **15** |

**Advertencia:** El script elimina los documentos existentes antes de insertar los datos de prueba. Debe ejecutarse únicamente en un entorno de desarrollo o pruebas.

## 9. Relación con Angular

Durante el Avance 2, el frontend Angular utiliza `json-server` para realizar las operaciones CRUD mediante HTTP.

El archivo `frontend/db.json` continúa siendo la fuente de datos temporal de la aplicación.

El modelo MongoDB documentado aquí representa la estructura prevista para la base de datos definitiva.

En una etapa posterior, una API REST desarrollada con Node.js y Express permitirá conectar Angular con MongoDB.

Por lo tanto, la implementación del modelo MongoDB no requiere modificar el CRUD existente durante el Avance 2.

## 10. Conclusión

El modelo de datos de PokeStock utiliza tres colecciones relacionadas: `categorias`, `productos` y `pedidos`.

Las relaciones por referencia permiten conservar la estructura de las entidades desarrolladas durante el Avance 1, reducir la duplicación de información y facilitar la evolución del sistema.

El diseño documenta las colecciones, sus documentos de ejemplo, las relaciones y las decisiones de modelado necesarias para preparar la implementación de MongoDB.