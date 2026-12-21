const Producto = require('../models/Producto');

// Obtener productos con filtro opcional por categoría
async function obtenerProductos(req, res, next) {
  try {
    const { categoria } = req.query;
    const filtro = {};

    if (categoria !== undefined) {
      if (
        typeof categoria !== 'string' ||
        !categoria.trim()
      ) {
        return res.status(400).json({
          mensaje: 'La categoría proporcionada no es válida.'
        });
      }

      filtro.categoriaId = categoria.trim();
    }

    const productos = await Producto.find(filtro)
      .sort({ nombre: 1 });

    return res.status(200).json(productos);

  } catch (error) {
    next(error);
  }
}

// Obtener estadísticas del inventario
async function obtenerEstadisticas(req, res, next) {
  try {
    const estadisticasPorCategoria = await Producto.aggregate([
      {
        $group: {
          _id: '$categoriaId',
          cantidadProductos: { $sum: 1 },
          unidadesDisponibles: { $sum: '$stock' },
          valorInventario: {
            $sum: {
              $multiply: ['$precio', '$stock']
            }
          }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    const totalProductos = estadisticasPorCategoria.reduce(
      (total, categoria) => total + categoria.cantidadProductos,
      0
    );

    const totalUnidades = estadisticasPorCategoria.reduce(
      (total, categoria) => total + categoria.unidadesDisponibles,
      0
    );

    const valorTotalInventario = estadisticasPorCategoria.reduce(
      (total, categoria) => total + categoria.valorInventario,
      0
    );

    return res.status(200).json({
      totalProductos,
      totalUnidades,
      valorTotalInventario,
      estadisticasPorCategoria
    });

  } catch (error) {
    next(error);
  }
}

// Obtener producto por ID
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

    return res.status(200).json(producto);

  } catch (error) {
    next(error);
  }
}

// Crear producto
async function crearProducto(req, res, next) {
  try {
    const producto = await Producto.create(req.body);

    return res.status(201).json(producto);

  } catch (error) {
    next(error);
  }
}

// Actualizar producto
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

    return res.status(200).json(producto);

  } catch (error) {
    next(error);
  }
}

// Eliminar producto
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

    return res.status(200).json({
      mensaje: 'Producto eliminado correctamente'
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerProductos,
  obtenerEstadisticas,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};