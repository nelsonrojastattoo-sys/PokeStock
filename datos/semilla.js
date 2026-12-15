// PokeStock - Script de semilla MongoDB
// Proyecto final - Avance 2
// Base de datos: pokestock

// Seleccionar la base de datos
const baseDatos = db.getSiblingDB('pokestock');

// Crear colecciones si no existen
const colecciones = baseDatos.getCollectionNames();

if (!colecciones.includes('categorias')) {
  baseDatos.createCollection('categorias');
}

if (!colecciones.includes('productos')) {
  baseDatos.createCollection('productos');
}

if (!colecciones.includes('pedidos')) {
  baseDatos.createCollection('pedidos');
}

// Limpiar los datos de prueba anteriores
// ATENCION: este script reemplaza los registros de estas colecciones.
baseDatos.categorias.deleteMany({});
baseDatos.productos.deleteMany({});
baseDatos.pedidos.deleteMany({});

// Insertar cinco categorias
baseDatos.categorias.insertMany([
  {
    id: 'CAT001',
    nombre: 'Scarlet & Violet',
    descripcion: 'Expansion Pokemon TCG Scarlet & Violet',
    fechaLanzamiento: new Date('2023-03-31')
  },
  {
    id: 'CAT002',
    nombre: 'Paldea Evolved',
    descripcion: 'Expansion Pokemon TCG Paldea Evolved',
    fechaLanzamiento: new Date('2023-06-09')
  },
  {
    id: 'CAT003',
    nombre: 'Obsidian Flames',
    descripcion: 'Expansion Pokemon TCG Obsidian Flames',
    fechaLanzamiento: new Date('2023-08-11')
  },
  {
    id: 'CAT004',
    nombre: '151',
    descripcion: 'Coleccion Pokemon TCG 151',
    fechaLanzamiento: new Date('2023-09-22')
  },
  {
    id: 'CAT005',
    nombre: 'Paradox Rift',
    descripcion: 'Expansion Pokemon TCG Paradox Rift',
    fechaLanzamiento: new Date('2023-11-03')
  }
]);

// Insertar cinco productos
baseDatos.productos.insertMany([
  {
    id: 'PROD001',
    nombre: 'Charizard ex',
    descripcion: 'Carta Pokemon TCG Charizard ex',
    precio: 18000,
    stock: 7,
    rareza: 'UltraRara',
    tipoProducto: 'Carta',
    categoriaId: 'CAT001'
  },
  {
    id: 'PROD002',
    nombre: 'Pikachu',
    descripcion: 'Carta Pokemon TCG Pikachu',
    precio: 3500,
    stock: 12,
    rareza: 'Comun',
    tipoProducto: 'Carta',
    categoriaId: 'CAT002'
  },
  {
    id: 'PROD003',
    nombre: 'Booster Pokemon TCG',
    descripcion: 'Sobre de cartas Pokemon TCG',
    precio: 2500,
    stock: 20,
    rareza: 'Comun',
    tipoProducto: 'Sobre',
    categoriaId: 'CAT003'
  },
  {
    id: 'PROD004',
    nombre: 'Elite Trainer Box',
    descripcion: 'Caja Elite Trainer Box Pokemon TCG',
    precio: 35000,
    stock: 4,
    rareza: 'Rara',
    tipoProducto: 'ETB',
    categoriaId: 'CAT004'
  },
  {
    id: 'PROD005',
    nombre: 'Booster Box Pokemon TCG',
    descripcion: 'Caja de sobres Pokemon TCG',
    precio: 75000,
    stock: 2,
    rareza: 'Rara',
    tipoProducto: 'BoosterBox',
    categoriaId: 'CAT005'
  }
]);

// Insertar cinco pedidos
baseDatos.pedidos.insertMany([
  {
    id: 'PED001',
    cliente: 'Cliente Uno',
    productos: ['PROD001'],
    total: 18000,
    estado: 'Pendiente',
    observaciones: 'Pedido de prueba'
  },
  {
    id: 'PED002',
    cliente: 'Cliente Dos',
    productos: ['PROD002', 'PROD003'],
    total: 6000,
    estado: 'Confirmado',
    observaciones: 'Pedido confirmado'
  },
  {
    id: 'PED003',
    cliente: 'Cliente Tres',
    productos: ['PROD004'],
    total: 35000,
    estado: 'Preparando',
    observaciones: 'Pedido en preparacion'
  },
  {
    id: 'PED004',
    cliente: 'Cliente Cuatro',
    productos: ['PROD005'],
    total: 75000,
    estado: 'Enviado',
    observaciones: 'Pedido enviado'
  },
  {
    id: 'PED005',
    cliente: 'Cliente Cinco',
    productos: ['PROD001', 'PROD002'],
    total: 21500,
    estado: 'Entregado',
    observaciones: 'Pedido entregado'
  }
]);

// Mostrar resultados
print('====================================');
print('POKESTOCK - SEMILLA MONGODB');
print('====================================');

print('Base de datos: pokestock');

print('Categorias: ' + baseDatos.categorias.countDocuments({}));
print('Productos: ' + baseDatos.productos.countDocuments({}));
print('Pedidos: ' + baseDatos.pedidos.countDocuments({}));

print('====================================');
print('Semilla ejecutada correctamente');