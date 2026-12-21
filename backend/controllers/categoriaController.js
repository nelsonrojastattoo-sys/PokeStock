const Categoria = require('../models/Categoria');

async function obtenerCategorias(req, res, next) {
  try {
    const categorias = await Categoria.find().sort({ nombre: 1 });

    res.status(200).json(categorias);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerCategorias
};
