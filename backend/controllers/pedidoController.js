const mongoose = require('mongoose');

const Pedido = require('../models/Pedido');
const Producto = require('../models/Producto');

const ESTADOS = [
  'Pendiente',
  'Confirmado',
  'Preparando',
  'Enviado',
  'Entregado',
  'Cancelado'
];

class ErrorPedido extends Error {
  constructor(mensaje, estado = 400) {
    super(mensaje);
    this.status = estado;
  }
}

function responderError(error, res, next) {
  if (error instanceof ErrorPedido) {
    return res.status(error.status).json({
      mensaje: error.message
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      mensaje: 'Ya existe un pedido con ese identificador.'
    });
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      mensaje: error.message
    });
  }

  return next(error);
}

// Obtener todos los pedidos
async function obtenerPedidos(req, res, next) {
  try {
    const pedidos = await Pedido.find().sort({
      createdAt: -1
    });

    res.status(200).json(pedidos);
  } catch (error) {
    next(error);
  }
}

// Obtener un pedido por ID
async function obtenerPedidoPorId(req, res, next) {
  try {
    const pedido = await Pedido.findOne({
      id: req.params.id
    });

    if (!pedido) {
      return res.status(404).json({
        mensaje: 'Pedido no encontrado'
      });
    }

    res.status(200).json(pedido);
  } catch (error) {
    next(error);
  }
}

// Crear pedido y descontar inventario
async function crearPedido(req, res, next) {
  const sesion = await mongoose.startSession();

  try {
    const datos = req.body;

    if (
      !datos ||
      typeof datos.id !== 'string' ||
      !datos.id.trim() ||
      typeof datos.cliente !== 'string' ||
      !datos.cliente.trim() ||
      !Array.isArray(datos.productos) ||
      datos.productos.length === 0
    ) {
      throw new ErrorPedido(
        'El pedido debe incluir ID, cliente y productos.'
      );
    }

    const cantidades = new Map();

    for (const item of datos.productos) {
      if (
        !item ||
        typeof item.productoId !== 'string' ||
        !item.productoId.trim() ||
        !Number.isSafeInteger(item.cantidad) ||
        item.cantidad <= 0
      ) {
        throw new ErrorPedido(
          'El pedido contiene productos o cantidades inválidas.'
        );
      }

      const id = item.productoId.trim();

      const acumulado =
        (cantidades.get(id) || 0) + item.cantidad;

      if (!Number.isSafeInteger(acumulado)) {
        throw new ErrorPedido(
          'La cantidad solicitada es demasiado grande.'
        );
      }

      cantidades.set(id, acumulado);
    }

    let pedidoCreado;

    await sesion.withTransaction(async () => {
      const detalles = [];
      let total = 0;

      for (const [id, cantidad] of cantidades) {
        const producto = await Producto.findOne({
          id
        }).session(sesion);

        if (!producto) {
          throw new ErrorPedido(
            `Producto no encontrado: ${id}`,
            404
          );
        }

        if (
          !Number.isFinite(producto.precio) ||
          producto.precio < 0
        ) {
          throw new ErrorPedido(
            `El producto ${producto.nombre} tiene un precio inválido.`
          );
        }

        const actualizacion =
          await Producto.updateOne(
            {
              id,
              stock: { $gte: cantidad }
            },
            {
              $inc: { stock: -cantidad }
            },
            {
              session: sesion,
              runValidators: true
            }
          );

        if (actualizacion.modifiedCount !== 1) {
          throw new ErrorPedido(
            `No hay suficientes existencias de ${producto.nombre}.`,
            409
          );
        }

        const subtotal =
          producto.precio * cantidad;

        if (!Number.isFinite(subtotal)) {
          throw new ErrorPedido(
            'No se pudo calcular el subtotal.'
          );
        }

        detalles.push({
          productoId: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          cantidad,
          subtotal
        });

        total += subtotal;
      }

      if (!Number.isFinite(total)) {
        throw new ErrorPedido(
          'No se pudo calcular el total del pedido.'
        );
      }

      const nuevosPedidos = await Pedido.create(
        [
          {
            id: datos.id.trim(),
            codigoPedido: datos.codigoPedido,
            cliente: datos.cliente.trim(),
            whatsapp: datos.whatsapp,
            fecha: new Date().toISOString(),
            productos: detalles,
            total,
            estado: 'Pendiente',
            observaciones: datos.observaciones
          }
        ],
        { session: sesion }
      );

      pedidoCreado = nuevosPedidos[0];
    });

    res.status(201).json(pedidoCreado);

  } catch (error) {
    return responderError(error, res, next);
  } finally {
    await sesion.endSession();
  }
}

// Actualizar el estado de un pedido
async function actualizarEstadoPedido(req, res, next) {
  const { estado } = req.body || {};

  if (!ESTADOS.includes(estado)) {
    return res.status(400).json({
      mensaje: 'Estado de pedido no válido'
    });
  }

  const sesion = await mongoose.startSession();

  try {
    let pedidoActualizado;

    await sesion.withTransaction(async () => {
      const pedido = await Pedido.findOne({
        id: req.params.id
      }).session(sesion);

      if (!pedido) {
        throw new ErrorPedido(
          'Pedido no encontrado',
          404
        );
      }

      if (pedido.estado === estado) {
        pedidoActualizado = pedido;
        return;
      }

      if (pedido.estado === 'Cancelado') {
        throw new ErrorPedido(
          'Un pedido cancelado no puede cambiar de estado.',
          409
        );
      }

      if (estado === 'Cancelado') {
        if (pedido.estado !== 'Pendiente') {
          throw new ErrorPedido(
            'Solo se pueden cancelar pedidos pendientes.',
            409
          );
        }

        const cantidades = new Map();

        for (const item of pedido.productos) {
          if (
            !Number.isSafeInteger(item.cantidad) ||
            item.cantidad <= 0
          ) {
            throw new ErrorPedido(
              'El pedido contiene cantidades inválidas.'
            );
          }

          const acumulado =
            (cantidades.get(item.productoId) || 0) +
            item.cantidad;

          if (!Number.isSafeInteger(acumulado)) {
            throw new ErrorPedido(
              'Cantidad de devolución inválida.'
            );
          }

          cantidades.set(item.productoId, acumulado);
        }

        for (const [id, cantidad] of cantidades) {
          const resultado = await Producto.updateOne(
            { id },
            {
              $inc: { stock: cantidad }
            },
            {
              session: sesion,
              runValidators: true
            }
          );

          if (resultado.modifiedCount !== 1) {
            throw new ErrorPedido(
              `No se pudo restaurar el inventario del producto ${id}.`,
              409
            );
          }
        }
      }

      pedido.estado = estado;

      await pedido.save({
        session: sesion
      });

      pedidoActualizado = pedido;
    });

    res.status(200).json(pedidoActualizado);

  } catch (error) {
    return responderError(error, res, next);
  } finally {
    await sesion.endSession();
  }
}

// Eliminar un pedido cancelado
async function eliminarPedido(req, res, next) {
  try {
    const pedido = await Pedido.findOne({
      id: req.params.id
    });

    if (!pedido) {
      return res.status(404).json({
        mensaje: 'Pedido no encontrado'
      });
    }

    if (pedido.estado !== 'Cancelado') {
      return res.status(409).json({
        mensaje:
          'Por seguridad, solo se pueden eliminar pedidos cancelados.'
      });
    }

    const eliminado = await Pedido.findOneAndDelete({
      id: req.params.id,
      estado: 'Cancelado'
    });

    if (!eliminado) {
      return res.status(409).json({
        mensaje: 'El pedido cambió de estado. Verifique antes de eliminar.'
      });
    }

    res.status(200).json({
      mensaje: 'Pedido eliminado correctamente'
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerPedidos,
  obtenerPedidoPorId,
  crearPedido,
  actualizarEstadoPedido,
  eliminarPedido
};