const express = require('express');

const {
  obtenerProductos,
  obtenerEstadisticas,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controllers/productoController');

const router = express.Router();

// Listar productos y filtrar por categoría
router.get('/', obtenerProductos);

// Estadísticas del inventario
router.get('/estadisticas', obtenerEstadisticas);

// Consultar producto por ID
router.get('/:id', obtenerProductoPorId);

// Crear producto
router.post('/', crearProducto);

// Actualizar producto
router.put('/:id', actualizarProducto);

// Eliminar producto
router.delete('/:id', eliminarProducto);

module.exports = router;