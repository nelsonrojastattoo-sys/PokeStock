const express = require('express');
const cors = require('cors');

const app = express();

// Permitir solicitudes únicamente desde Angular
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

module.exports = app;