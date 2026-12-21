const Producto = require('../models/Producto');

// Obtener todos los productos
async function obtenerProductos(req, res, next) {
  try {
    const productos = await Producto.find().sort({ nombre: 1 });

    res.status(200).json(productos);
  } catch (error) {
    next(error);
  }
}

// Obtener un producto por su identificador
async function obtenerProductoPorId(req, res, next) {
  try {
    const producto = await Producto.findOne({
      id: req.params.id
    });

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.status(200).json(producto);
  } catch (error) {
    next(error);
  }
}

// Crear un producto
async function crearProducto(req, res, next) {
  try {
    const producto = await Producto.create(req.body);

    res.status(201).json(producto);
  } catch (error) {
    next(error);
  }
}

// Actualizar un producto
async function actualizarProducto(req, res, next) {
  try {
    const producto = await Producto.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.status(200).json(producto);
  } catch (error) {
    next(error);
  }
}

// Eliminar un producto
async function eliminarProducto(req, res, next) {
  try {
    const producto = await Producto.findOneAndDelete({
      id: req.params.id
    });

    if (!producto) {
      return res.status(404).json({
        mensaje: 'Producto no encontrado'
      });
    }

    res.status(200).json({
      mensaje: 'Producto eliminado correctamente'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};