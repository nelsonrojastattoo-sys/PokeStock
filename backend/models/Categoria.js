const mongoose = require('mongoose');

const categoriaSchema = new mongoose.Schema(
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

    fechaLanzamiento: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Categoria = mongoose.model(
  'Categoria',
  categoriaSchema
);

module.exports = Categoria;