'use strict';

const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const Categoria = require('../models/Categoria');
const Producto = require('../models/Producto');
const Pedido = require('../models/Pedido');

const NOMBRE_BD = 'pokestock_semilla';

const URI =
  `mongodb://127.0.0.1:27017/${NOMBRE_BD}?replicaSet=rs0`;

const ARCHIVO_DATOS = path.join(
  __dirname,
  'catalogo-inicial.json'
);

async function ejecutarSemilla() {

  if (!process.argv.includes('--confirmar-semilla')) {
    console.error(
      'Ejecuta: node datos/semilla.js --confirmar-semilla'
    );
    process.exitCode = 1;
    return;
  }

  let session;

  try {

    if (!fs.existsSync(ARCHIVO_DATOS)) {
      throw new Error(
        'No existe datos/catalogo-inicial.json'
      );
    }

    const datos = JSON.parse(
      fs.readFileSync(ARCHIVO_DATOS, 'utf8')
    );

    const {
      categorias,
      productos,
      pedidos
    } = datos;

    if (
      !Array.isArray(categorias) ||
      !Array.isArray(productos) ||
      !Array.isArray(pedidos) ||
      !categorias.length ||
      !productos.length ||
      !pedidos.length
    ) {
      throw new Error(
        'Los datos iniciales están incompletos.'
      );
    }

    console.log('Conectando a MongoDB...');

    await mongoose.connect(URI, {
      serverSelectionTimeoutMS: 5000
    });

    if (mongoose.connection.name !== NOMBRE_BD) {
      throw new Error('Base de datos inesperada.');
    }

    console.log(
      'Base de datos activa:',
      mongoose.connection.name
    );

    const existentes = {
      categorias: await Categoria.countDocuments(),
      productos: await Producto.countDocuments(),
      pedidos: await Pedido.countDocuments()
    };

    const totalExistente = Object.values(
      existentes
    ).reduce((a, b) => a + b, 0);

    if (totalExistente > 0) {

      console.log('\nLa base contiene registros existentes.');
      console.log('No se modificará ningún documento.');

      console.log('\nESTADO ACTUAL');
      console.log('Categorías:', existentes.categorias);
      console.log('Productos:', existentes.productos);
      console.log('Pedidos:', existentes.pedidos);

      console.log('\nSEMILLA FINALIZADA SIN CAMBIOS');

      return;
    }

    // Validar todos los documentos antes de insertar.
    for (const categoria of categorias) {
      await new Categoria(categoria).validate();
    }

    for (const producto of productos) {
      await new Producto(producto).validate();
    }

    for (const pedido of pedidos) {
      await new Pedido(pedido).validate();
    }

    session = await mongoose.startSession();

    await session.withTransaction(async () => {

      // Comprobar nuevamente que las colecciones
      // estén vacías dentro de la transacción.

 const conteos = [
  await Categoria.countDocuments().session(session),
  await Producto.countDocuments().session(session),
  await Pedido.countDocuments().session(session)
];

      if (conteos.some(cantidad => cantidad !== 0)) {
        throw new Error(
          'La base ya contiene registros. Operación cancelada.'
        );
      }

      await Categoria.insertMany(categorias, { session });

      await Producto.insertMany(productos, { session });

      await Pedido.insertMany(pedidos, { session });

    });

    console.log('\nSEMILLA COMPLETADA CORRECTAMENTE');

    console.log(
      'Categorías:',
      await Categoria.countDocuments()
    );

    console.log(
      'Productos:',
      await Producto.countDocuments()
    );

    console.log(
      'Pedidos:',
      await Pedido.countDocuments()
    );

  } catch (error) {

    console.error('\nERROR EJECUTANDO LA SEMILLA');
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