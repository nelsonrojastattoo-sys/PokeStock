const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    nombre: {
      type: String,
      required: true,
      trim: true
    },

    descripcion: {
      type: String,
      trim: true
    },

    precio: {
      type: Number,
      required: true,
      min: 0
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: 'El stock debe ser un número entero'
      }
    },

    rareza: {
      type: String,
      required: true,
      enum: [
        'Comun',
        'Infrecuente',
        'Rara',
        'UltraRara',
        'Secreta'
      ]
    },

    tipoProducto: {
      type: String,
      required: true,
      enum: [
        'Carta',
        'Sobre',
        'ETB',
        'BoosterBox'
      ]
    },

    categoriaId: {
      type: String,
      required: true,
      trim: true
    },

    imagen: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Producto = mongoose.model(
  'Producto',
  productoSchema
);

module.exports = Producto;