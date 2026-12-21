const express = require('express');

const {
  obtenerPedidos,
  obtenerPedidoPorId,
  crearPedido,
  actualizarEstadoPedido,
  eliminarPedido
} = require('../controllers/pedidoController');

const router = express.Router();

// Obtener todos los pedidos
router.get('/', obtenerPedidos);

// Obtener un pedido por ID
router.get('/:id', obtenerPedidoPorId);

// Crear un nuevo pedido
router.post('/', crearPedido);

// Actualizar el estado de un pedido
router.patch('/:id/estado', actualizarEstadoPedido);

// Eliminar un pedido
router.delete('/:id', eliminarPedido);

module.exports = router;