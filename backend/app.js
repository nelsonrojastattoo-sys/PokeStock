const express = require('express');
const cors = require('cors');

const categoriaRoutes = require('./routes/categoriaRoutes');
const productoRoutes = require('./routes/productoRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const errorHandler = require('./middleware/errorHandler');

const app = express();

// Permitir solicitudes desde Angular
app.use(cors({
  origin: 'http://localhost:4200'
}));

// Permitir recibir datos JSON
app.use(express.json());

// Ruta inicial para comprobar la API
app.get('/', (req, res) => {
  res.status(200).json({
    mensaje: 'API de PokéStock funcionando correctamente'
  });
});

// Rutas de categorías
app.use('/api/categorias', categoriaRoutes);

// Rutas de productos
app.use('/api/productos', productoRoutes);

// Rutas de pedidos
app.use('/api/pedidos', pedidoRoutes);

// Manejar rutas desconocidas
app.use((req, res) => {
  res.status(404).json({
    mensaje: 'La ruta solicitada no existe.'
  });
});

// Middleware centralizado de errores
app.use(errorHandler);

module.exports = app;