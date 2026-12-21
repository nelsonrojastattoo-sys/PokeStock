const { randomUUID } = require('node:crypto');

const Categoria = require('../models/Categoria');
const Producto = require('../models/Producto');

async function obtenerCategorias(req, res, next) {
  try {
    const categorias = await Categoria.find().sort({ nombre: 1 });

    return res.status(200).json(categorias);
  } catch (error) {
    next(error);
  }
}

async function obtenerCategoriaPorId(req, res, next) {
  try {
    const categoria = await Categoria.findOne({
      id: req.params.id
    });

    if (!categoria) {
      return res.status(404).json({
        mensaje: 'Categoría no encontrada.'
      });
    }

    return res.status(200).json(categoria);
  } catch (error) {
    next(error);
  }
}

function validarDatos(datos) {
  if (
    typeof datos.nombre !== 'string' ||
    !datos.nombre.trim()
  ) {
    return 'El nombre de la categoría es obligatorio.';
  }

  if (
    !datos.fechaLanzamiento ||
    Number.isNaN(new Date(datos.fechaLanzamiento).getTime())
  ) {
    return 'La fecha de lanzamiento no es válida.';
  }

  if (
    datos.descripcion !== undefined &&
    typeof datos.descripcion !== 'string'
  ) {
    return 'La descripción debe ser texto.';
  }

  return null;
}

async function crearCategoria(req, res, next) {
  try {
    const error = validarDatos(req.body);

    if (error) {
      return res.status(400).json({ mensaje: error });
    }

    const categoria = await Categoria.create({
      id: `CAT-${randomUUID()}`,
      nombre: req.body.nombre.trim(),
      descripcion: req.body.descripcion || '',
      fechaLanzamiento: new Date(req.body.fechaLanzamiento)
    });

    return res.status(201).json(categoria);
  } catch (error) {
    next(error);
  }
}

async function actualizarCategoria(req, res, next) {
  try {
    const error = validarDatos(req.body);

    if (error) {
      return res.status(400).json({ mensaje: error });
    }

    const categoria = await Categoria.findOneAndUpdate(
      { id: req.params.id },
      {
        $set: {
          nombre: req.body.nombre.trim(),
          descripcion: req.body.descripcion || '',
          fechaLanzamiento: new Date(req.body.fechaLanzamiento)
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!categoria) {
      return res.status(404).json({
        mensaje: 'Categoría no encontrada.'
      });
    }

    return res.status(200).json(categoria);
  } catch (error) {
    next(error);
  }
}

async function eliminarCategoria(req, res, next) {
  try {
    const categoria = await Categoria.findOne({
      id: req.params.id
    });

    if (!categoria) {
      return res.status(404).json({
        mensaje: 'Categoría no encontrada.'
      });
    }

    const productosAsociados = await Producto.countDocuments({
      categoriaId: categoria.id
    });

    if (productosAsociados > 0) {
      return res.status(400).json({
        mensaje:
          'No se puede eliminar esta categoría porque tiene productos asociados.'
      });
    }

    await Categoria.deleteOne({ id: categoria.id });

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerCategorias,
  obtenerCategoriaPorId,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria
};