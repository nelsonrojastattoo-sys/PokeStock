'use strict';

const mongoose = require('mongoose');

const Categoria = require('../models/Categoria');
const Producto = require('../models/Producto');
const Pedido = require('../models/Pedido');

// Base exclusiva para pruebas.
// Nunca utilizar pokestock_final ni pokestock.
const NOMBRE_BD = 'pokestock_semilla';

const URI =
  `mongodb://127.0.0.1:27017/${NOMBRE_BD}?replicaSet=rs0`;

// --------------------------------------------------
// CATEGORÍAS
// --------------------------------------------------

const nombresCategorias = [
  'Scarlet & Violet',
  'Paldea Evolved',
  'Obsidian Flames',
  '151',
  'Paradox Rift',
  'Paldean Fates',
  'Temporal Forces',
  'Twilight Masquerade',
  'Stellar Crown',
  'Surging Sparks'
];

const categorias = nombresCategorias.map((nombre, indice) => ({
  id: `cat-${String(indice + 1).padStart(2, '0')}`,
  nombre,
  descripcion: `Expansión Pokémon TCG ${nombre}`,
  fechaLanzamiento: new Date(
    Date.UTC(2023 + Math.floor(indice / 5), indice % 12, 15)
  )
}));

// --------------------------------------------------
// PRODUCTOS
// --------------------------------------------------

const datosProductos = [
  ['Pikachu', 2500, 10, 'Comun', 'Carta'],
  ['Charizard ex', 15000, 5, 'UltraRara', 'Carta'],
  ['Mew ex', 12000, 8, 'UltraRara', 'Carta'],
  ['Gardevoir ex', 8500, 6, 'Rara', 'Carta'],
  ['Miraidon ex', 9000, 7, 'Rara', 'Carta'],
  ['Koraidon ex', 8500, 4, 'Rara', 'Carta'],
  ['Lucario', 3500, 12, 'Infrecuente', 'Carta'],
  ['Gengar', 4500, 9, 'Rara', 'Carta'],
  ['Umbreon', 11000, 3, 'UltraRara', 'Carta'],
  ['Eevee', 2000, 20, 'Comun', 'Carta'],
  ['Sobre Scarlet & Violet', 3000, 25, 'Comun', 'Sobre'],
  ['Sobre Paldea Evolved', 3000, 18, 'Comun', 'Sobre'],
  ['Sobre Obsidian Flames', 3500, 15, 'Comun', 'Sobre'],
  ['Sobre Pokémon 151', 4500, 0, 'Comun', 'Sobre'],
  ['ETB Paldean Fates', 35000, 4, 'Rara', 'ETB'],
  ['ETB Temporal Forces', 32000, 5, 'Rara', 'ETB'],
  ['ETB Stellar Crown', 34000, 3, 'Rara', 'ETB'],
  ['Booster Box Paradox Rift', 85000, 2, 'Rara', 'BoosterBox'],
  ['Booster Box Surging Sparks', 95000, 2, 'Rara', 'BoosterBox'],
  ['Carta promocional de prueba', 0, 1, 'Secreta', 'Carta']
];

const productos = datosProductos.map((datos, indice) => {
  const [nombre, precio, stock, rareza, tipoProducto] = datos;

  return {
    id: `prod-${String(indice + 1).padStart(2, '0')}`,
    nombre,
    descripcion: `Producto Pokémon TCG: ${nombre}`,
    precio,
    stock,
    rareza,
    tipoProducto,
    categoriaId: categorias[indice % categorias.length].id,
    imagen: ''
  };
});

// --------------------------------------------------
// PEDIDOS
// --------------------------------------------------

const estados = [
  'Pendiente',
  'Confirmado',
  'Preparando',
  'Enviado',
  'Entregado',
  'Cancelado'
];

const pedidos = Array.from({ length: 10 }, (_, indice) => {

  const producto = productos[indice];

  const cantidad = indice % 3 === 0 ? 2 : 1;

  const subtotal = producto.precio * cantidad;

  return {
    id: `pedido-${String(indice + 1).padStart(2, '0')}`,

    codigoPedido:
      `Pedido-${String(indice + 1).padStart(5, '0')}AAA`,

    cliente: `Cliente de prueba ${indice + 1}`,

    whatsapp: `8888${String(indice + 1).padStart(4, '0')}`,

    fecha: new Date(
      Date.UTC(2026, 11, indice + 1)
    ).toISOString(),

    productos: [
      {
        productoId: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad,
        subtotal
      }
    ],

    total: subtotal,

    estado: estados[indice % estados.length],

    observaciones: 'Pedido generado para pruebas académicas'
  };
});

// --------------------------------------------------
// EJECUCIÓN
// --------------------------------------------------

async function ejecutarSemilla() {

  // Evita ejecuciones accidentales.
  if (!process.argv.includes('--confirmar-semilla')) {
    console.error(
      'Para ejecutar la semilla utiliza: ' +
      'node datos/semilla.js --confirmar-semilla'
    );
    process.exitCode = 1;
    return;
  }

  // Protección adicional contra cambios accidentales.
  if (NOMBRE_BD !== 'pokestock_semilla') {
    throw new Error('Nombre de base de datos no permitido.');
  }

  let session;

  try {

    console.log('Conectando a MongoDB...');

    await mongoose.connect(URI, {
      serverSelectionTimeoutMS: 5000
    });

    const nombreConexion = mongoose.connection.name;

    if (nombreConexion !== NOMBRE_BD) {
      throw new Error(
        `Conexión inesperada a la base ${nombreConexion}`
      );
    }

    console.log(`Base de pruebas: ${nombreConexion}`);

    session = await mongoose.startSession();

    // Todas las operaciones se realizan en una transacción.
    // Si alguna falla, se revierten los cambios.

    await session.withTransaction(async () => {

      // Limpieza exclusiva de la base de pruebas.
      await Pedido.deleteMany({}, { session });
      await Producto.deleteMany({}, { session });
      await Categoria.deleteMany({}, { session });

      // Inserción de documentos con validaciones Mongoose.
      await Categoria.insertMany(categorias, { session });

      await Producto.insertMany(productos, { session });

      await Pedido.insertMany(pedidos, { session });

    });

    console.log('\nSEMILLA COMPLETADA CORRECTAMENTE');

    console.log(`Categorías: ${await Categoria.countDocuments()}`);
    console.log(`Productos: ${await Producto.countDocuments()}`);
    console.log(`Pedidos: ${await Pedido.countDocuments()}`);

    console.log('\nCasos límite incluidos:');
    console.log('- Producto sin existencias.');
    console.log('- Producto con precio cero.');
    console.log('- Diferentes rarezas y tipos de producto.');
    console.log('- Diferentes estados de pedidos.');
    console.log('- Pedidos con diferentes cantidades.');

    console.log('\nBase pokestock_final: NO MODIFICADA');

  } catch (error) {

    console.error('\nError ejecutando la semilla:');
    console.error(error.message);

    process.exitCode = 1;

  } finally {

    if (session) {
      await session.endSession();
    }

    await mongoose.disconnect();

  }
}

ejecutarSemilla();