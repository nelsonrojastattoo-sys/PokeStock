const mongoose = require('mongoose');

// Esquema de cada producto incluido en un pedido
const detallePedidoSchema = new mongoose.Schema(
  {
    productoId: {
      type: String,
      required: true,
      trim: true
    },

    nombre: {
      type: String,
      required: true,
      trim: true
    },

    precio: {
      type: Number,
      required: true,
      min: 0
    },

    cantidad: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'La cantidad debe ser un número entero'
      }
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    _id: false
  }
);

// Esquema principal del pedido
const pedidoSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    codigoPedido: {
      type: String,
      trim: true
    },

    cliente: {
      type: String,
      required: true,
      trim: true
    },

    whatsapp: {
      type: String,
      trim: true
    },

    fecha: {
      type: String,
      required: true
    },

    productos: {
      type: [detallePedidoSchema],
      required: true,
      validate: {
        validator: function (productos) {
          return productos.length > 0;
        },
        message: 'El pedido debe contener al menos un producto'
      }
    },

    total: {
      type: Number,
      required: true,
      min: 0
    },

    estado: {
      type: String,
      required: true,
      enum: [
        'Pendiente',
        'Confirmado',
        'Preparando',
        'Enviado',
        'Entregado',
        'Cancelado'
      ],
      default: 'Pendiente'
    },

    observaciones: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Pedido = mongoose.model(
  'Pedido',
  pedidoSchema
);

module.exports = Pedido;
